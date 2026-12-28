import { Link } from "react-router-dom";
import { Logo } from "../components/Logo";
import { useAuth } from "../auth/AuthContext";
import { usePageMeta } from "../lib/head";

export function NotFound() {
  usePageMeta({ title: "Page not found", noindex: true });
  const { user } = useAuth();

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Logo size={40} className="auth-logo" />
        <h1>Page not found</h1>
        <p className="not-found-text">
          The page you're looking for doesn't exist, or you may not have access to it.
        </p>
        <Link to={user ? "/" : "/login"} className="not-found-link">
          {user ? "Back to dashboard" : "Back to sign in"}
        </Link>
      </div>
    </div>
  );
}
