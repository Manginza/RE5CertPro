import { Navigate } from "react-router-dom";
import { AuthForm, useClaudeAuth } from "@/ClaudeAuth";

const SignInPage = () => {
  const { session, loading } = useClaudeAuth();
  if (loading) {
    return <div className="flex min-h-[60vh] items-center justify-center text-muted-foreground">Loading…</div>;
  }
  if (session) return <Navigate to="/" replace />;
  return <AuthForm />;
};

export default SignInPage;
