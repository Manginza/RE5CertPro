import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  isSignInWithEmailLink,
  signInWithEmailLink,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "@/integrations/firebase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

/* -------------------------------------------------------------------------- */
/*  Feature flags                                                              */
/* -------------------------------------------------------------------------- */

/** Public sign-up is open. Flip to `false` to lock the door. */
const ALLOW_SIGNUP = true;

export type ExamTrack = "RE1" | "RE5";

export interface UserProfile {
  user_id: string;
  email: string;
  exam_track: ExamTrack | null;
  is_revoked: boolean;
  created_at: string;
  updated_at: string;
}

/* -------------------------------------------------------------------------- */
/*  Normalised auth types                                                      */
/* -------------------------------------------------------------------------- */
// Kept shaped like the previous Supabase values so call sites that read
// `user.id`, `session.user.id` and `session.user.email` work unchanged.
export interface AuthUser {
  id: string;
  email: string | null;
}
interface AuthSession {
  user: AuthUser;
}

const toAuthUser = (fb: FirebaseUser): AuthUser => ({ id: fb.uid, email: fb.email });

/* -------------------------------------------------------------------------- */
/*  Profile helpers (Firestore: user_profiles/{uid})                           */
/* -------------------------------------------------------------------------- */

const nowISO = () => new Date().toISOString();

// Loads the profile doc, creating it on first sign-in. (Supabase created this
// row via an on-auth trigger; with Firebase the app creates it.)
async function ensureProfile(
  fb: FirebaseUser,
  examTrack: ExamTrack | null = null,
): Promise<UserProfile> {
  const ref = doc(db, "user_profiles", fb.uid);
  const snap = await getDoc(ref);
  if (snap.exists()) return snap.data() as UserProfile;
  const now = nowISO();
  const profile: UserProfile = {
    user_id: fb.uid,
    email: fb.email ?? "",
    exam_track: examTrack,
    is_revoked: false,
    created_at: now,
    updated_at: now,
  };
  await setDoc(ref, profile);
  return profile;
}

/* -------------------------------------------------------------------------- */
/*  Context                                                                    */
/* -------------------------------------------------------------------------- */

interface ClaudeAuthContextValue {
  session: AuthSession | null;
  user: AuthUser | null;
  profile: UserProfile | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const ClaudeAuthContext = createContext<ClaudeAuthContextValue | undefined>(
  undefined,
);

export const useClaudeAuth = (): ClaudeAuthContextValue => {
  const ctx = useContext(ClaudeAuthContext);
  if (!ctx) {
    throw new Error("useClaudeAuth must be used within a <ClaudeAuthProvider>");
  }
  return ctx;
};

/* -------------------------------------------------------------------------- */
/*  Provider                                                                   */
/* -------------------------------------------------------------------------- */

export const ClaudeAuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  // Distinguishes "haven't fetched the profile row yet" from "fetched, no
  // exam_track set" — needed so the track-chooser gate doesn't flash before
  // the profile has actually loaded.
  const [profileLoading, setProfileLoading] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Complete an email-link (passwordless) sign-in if the app was opened via
    // an invite link. The admin's InviteUserCard sends the link; onAuthStateChanged
    // then fires with the signed-in user.
    if (isSignInWithEmailLink(auth, window.location.href)) {
      let email = "";
      try {
        email = window.localStorage.getItem("re5-emailForSignIn") ?? "";
      } catch {
        /* storage unavailable */
      }
      // Cross-device: the link was opened on a different device, so ask for the
      // email it was sent to.
      if (!email) {
        email = window.prompt("Please confirm the email this link was sent to:") ?? "";
      }
      if (email) {
        signInWithEmailLink(auth, email, window.location.href)
          .then(() => {
            try {
              window.localStorage.removeItem("re5-emailForSignIn");
            } catch {
              /* noop */
            }
            // Strip the link params from the URL.
            window.history.replaceState({}, document.title, window.location.pathname);
          })
          .catch((err) => toast.error(friendlyAuthError(err)));
      }
    }

    // Firebase persists the session (IndexedDB) by default — "remember me" is
    // the default behaviour. onAuthStateChanged fires with the restored user.
    const unsub = onAuthStateChanged(auth, (u) => {
      setFbUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  // Whenever the signed-in user changes, load (or create) the user_profiles doc.
  // If the user has been revoked, force a sign-out.
  useEffect(() => {
    if (!fbUser) {
      setProfile(null);
      setProfileLoading(false);
      return;
    }

    let cancelled = false;
    setProfileLoading(true);
    (async () => {
      try {
        // An invited user may carry a track chosen by the admin (same device).
        let invitedTrack: ExamTrack | null = null;
        try {
          const stashed = window.localStorage.getItem("re5-trackForSignIn");
          if (stashed === "RE1" || stashed === "RE5") invitedTrack = stashed;
          window.localStorage.removeItem("re5-trackForSignIn");
        } catch {
          /* storage unavailable */
        }
        const data = await ensureProfile(fbUser, invitedTrack);
        if (cancelled) return;

        if (data.is_revoked) {
          await firebaseSignOut(auth);
          toast.error("Your account has been revoked. Contact the administrator.");
          setProfile(null);
          setProfileLoading(false);
          return;
        }

        setProfile(data);
        setProfileLoading(false);
      } catch (err) {
        if (cancelled) return;
        // Don't lock the user out for a transient fetch error.
        console.warn("[ClaudeAuth] failed to load user_profiles:", err);
        setProfile(null);
        setProfileLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [fbUser?.uid]);

  const signOut = async () => {
    // Reset the per-session track-redirect flag so the next user gets the
    // appropriate landing page on their first visit to "/".
    try {
      sessionStorage.removeItem("re1-track-redirected");
    } catch {
      // SSR / privacy-mode safety; nothing to do.
    }
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Sign out failed");
    }
  };

  const user = fbUser ? toAuthUser(fbUser) : null;
  const session = user ? { user } : null;

  return (
    <ClaudeAuthContext.Provider
      value={{
        session,
        user,
        profile,
        loading: loading || profileLoading,
        signOut,
      }}
    >
      {children}
    </ClaudeAuthContext.Provider>
  );
};

/* -------------------------------------------------------------------------- */
/*  Gate                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Renders `children` only when a user is authenticated AND has an exam
 * track on their profile. Otherwise it shows the sign-in/sign-up form, or
 * (for Google sign-ins that skip the track radio buttons) a one-time
 * "choose your track" prompt.
 */
export const ClaudeAuthGate: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { session, profile, loading } = useClaudeAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (!session) {
    return <AuthForm />;
  }

  if (!profile?.exam_track) {
    return <TrackChooser userId={session.user.id} email={session.user.email ?? ""} />;
  }

  return <>{children}</>;
};

/* -------------------------------------------------------------------------- */
/*  Track chooser (post Google sign-in, or any account missing a track)       */
/* -------------------------------------------------------------------------- */

const TrackChooser: React.FC<{ userId: string; email: string }> = ({
  userId,
  email,
}) => {
  const [track, setTrack] = useState<ExamTrack | "">("");
  const [submitting, setSubmitting] = useState(false);
  const { signOut } = useClaudeAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!track) return;
    setSubmitting(true);
    try {
      // The user_profiles doc already exists (created on first sign-in), so
      // merge the chosen track into it.
      await setDoc(
        doc(db, "user_profiles", userId),
        { exam_track: track, email, updated_at: nowISO() },
        { merge: true },
      );
      // ClaudeAuthProvider re-reads the profile on the next render; force it.
      window.location.reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save your choice");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>One last step</CardTitle>
          <CardDescription>Which exam are you preparing for?</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent>
            <RadioGroup value={track} onValueChange={(v) => setTrack(v as ExamTrack)} className="gap-2">
              <Label
                htmlFor="chooser-re1"
                className="flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm hover:bg-accent/40"
              >
                <RadioGroupItem id="chooser-re1" value="RE1" className="mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-semibold">RE1</span> — Key Individual
                  <span className="block text-xs text-muted-foreground">
                    Regulatory Examination for FSP managers / Key Individuals.
                  </span>
                </span>
              </Label>
              <Label
                htmlFor="chooser-re5"
                className="flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm hover:bg-accent/40"
              >
                <RadioGroupItem id="chooser-re5" value="RE5" className="mt-0.5" />
                <span className="leading-relaxed">
                  <span className="font-semibold">RE5</span> — Representative
                  <span className="block text-xs text-muted-foreground">
                    Regulatory Examination for client-facing representatives.
                  </span>
                </span>
              </Label>
            </RadioGroup>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" disabled={submitting || !track}>
              {submitting ? "Saving…" : "Continue"}
            </Button>
            <button
              type="button"
              className="text-sm text-muted-foreground hover:text-foreground"
              onClick={() => signOut()}
            >
              Sign out
            </button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Sign-in / Sign-up form                                                     */
/* -------------------------------------------------------------------------- */

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
    <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29A11.95 11.95 0 0 0 0 12c0 1.93.46 3.76 1.29 5.38l3.98-3.09z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
  </svg>
);

const AuthForm: React.FC = () => {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [examTrack, setExamTrack] = useState<ExamTrack | "">("");
  const [submitting, setSubmitting] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === "signin" || !ALLOW_SIGNUP) {
        await signInWithEmailAndPassword(auth, email, password);
        // onAuthStateChanged fires and the gate lets the user through.
      } else {
        if (!examTrack) {
          throw new Error("Please choose which exam you are preparing for.");
        }
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        // Firebase signs the user in immediately on account creation, so the
        // profile is created here with the chosen track and the gate proceeds.
        await ensureProfile(cred.user, examTrack);
        toast.success("Account created!");
      }
    } catch (err) {
      toast.error(friendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    try {
      // Popup sign-in. Requires the Google provider to be enabled in the
      // Firebase console (Authentication → Sign-in method → Google) and this
      // app's domain added under Authorized domains. New Google users get a
      // profile with no track, so the gate shows the TrackChooser next.
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      toast.error(friendlyAuthError(err));
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md border-border shadow-xl">
        <CardHeader>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">RE5 Certify Pro</p>
          <CardTitle>
            {mode === "signin" ? "Sign in" : "Create an account"}
          </CardTitle>
          <CardDescription>
            {mode === "signin"
              ? "Welcome back to RE5 Pro."
              : "Sign up to access RE5 Pro."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pb-0">
          <Button
            type="button"
            variant="outline"
            className="min-h-11 w-full gap-2"
            disabled={googleLoading}
            onClick={handleGoogle}
          >
            <GoogleIcon />
            {googleLoading ? "Please wait…" : "Continue with Google"}
          </Button>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            or use email
            <span className="h-px flex-1 bg-border" />
          </div>
        </CardContent>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={
                  mode === "signin" ? "current-password" : "new-password"
                }
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {mode === "signup" && (
              <div className="space-y-2">
                <Label>Which exam are you preparing for?</Label>
                <RadioGroup
                  value={examTrack}
                  onValueChange={(v) => setExamTrack(v as ExamTrack)}
                  className="gap-2"
                >
                  <Label
                    htmlFor="track-re1"
                    className="flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm hover:bg-accent/40"
                  >
                    <RadioGroupItem id="track-re1" value="RE1" className="mt-0.5" />
                    <span className="leading-relaxed">
                      <span className="font-semibold">RE1</span> — Key Individual
                      <span className="block text-xs text-muted-foreground">
                        Regulatory Examination for FSP managers / Key Individuals.
                      </span>
                    </span>
                  </Label>
                  <Label
                    htmlFor="track-re5"
                    className="flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-sm hover:bg-accent/40"
                  >
                    <RadioGroupItem id="track-re5" value="RE5" className="mt-0.5" />
                    <span className="leading-relaxed">
                      <span className="font-semibold">RE5</span> — Representative
                      <span className="block text-xs text-muted-foreground">
                        Regulatory Examination for client-facing representatives.
                      </span>
                    </span>
                  </Label>
                </RadioGroup>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="min-h-11 w-full" disabled={submitting}>
              {submitting
                ? "Please wait…"
                : mode === "signin"
                  ? "Sign in"
                  : "Sign up"}
            </Button>
            {ALLOW_SIGNUP && (
              <button
                type="button"
                className="text-sm text-muted-foreground hover:text-foreground"
                onClick={() =>
                  setMode((m) => (m === "signin" ? "signup" : "signin"))
                }
              >
                {mode === "signin"
                  ? "Need an account? Sign up"
                  : "Already have an account? Sign in"}
              </button>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*  Error messages                                                             */
/* -------------------------------------------------------------------------- */

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Sign in instead.";
    case "auth/invalid-email":
      return "That email address is not valid.";
    case "auth/weak-password":
      return "Password must be at least 6 characters.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Google sign-in was cancelled.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/operation-not-allowed":
    case "auth/configuration-not-found":
      return "This sign-in method isn't enabled yet in Firebase. Enable it in Authentication → Sign-in method.";
    case "auth/unauthorized-domain":
      return "This domain isn't authorized for sign-in. Add it in Firebase Authentication → Settings → Authorized domains.";
    case "auth/network-request-failed":
      return "Network error — check your connection.";
    default:
      return err instanceof Error ? err.message : "Authentication failed";
  }
}
