import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useClaudeAuth } from "@/ClaudeAuth";

const navItems = [
  { label: "Home", to: "/" },
  { label: "RE5 Course", to: "/course" },
  { label: "RE1", to: "/re1" },
  { label: "Study Guide", to: "/study-guide" },
  { label: "CPD", to: "/cpd-calculator" },
  { label: "Readiness", to: "/readiness" },
  { label: "Resources", to: "/resources" },
  { label: "Blog", to: "/blog" },
];

export function MainNav() {
  const [open, setOpen] = useState(false);
  const { session, profile, signOut } = useClaudeAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3 text-slate-100" activeClassName="text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-sm font-extrabold text-slate-950">
            R
          </div>
          <div>
            <div className="text-base font-semibold text-white">RE5 Certify Pro</div>
            <div className="text-xs text-slate-400">FSCA RE5 / RE1 exam prep</div>
          </div>
        </NavLink>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800 hover:text-amber-300"
                activeClassName="bg-slate-800 text-amber-200"
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {session ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="hidden rounded-full border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 sm:inline-flex"
            >
              Sign out{profile?.exam_track ? ` · ${profile.exam_track}` : ""}
            </button>
          ) : (
            <Link
              to="/signin"
              className="hidden rounded-full bg-amber-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-amber-300 sm:inline-flex"
            >
              Sign in
            </Link>
          )}

          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-200 lg:hidden"
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="lg:hidden">
          <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
            <nav className="rounded-[28px] border border-slate-800/70 bg-slate-950/98 p-4">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className="rounded-2xl px-3 py-3 text-sm font-medium text-slate-100 hover:bg-slate-800"
                    activeClassName="bg-slate-800 text-amber-200"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                ))}
                {session ? (
                  <button type="button" onClick={() => { signOut(); setOpen(false); }} className="rounded-2xl px-3 py-3 text-left text-sm text-slate-100">
                    Sign out
                  </button>
                ) : (
                  <Link to="/signin" onClick={() => setOpen(false)} className="rounded-2xl px-3 py-3 text-sm text-amber-300">
                    Sign in
                  </Link>
                )}
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
