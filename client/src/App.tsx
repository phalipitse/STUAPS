import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { InstitutionProvider } from "./institutions/InstitutionContext";
import { Layout } from "./components/Layout";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ForgotUsername } from "./pages/ForgotUsername";
import { Privacy } from "./pages/Privacy";
import { Landing } from "./pages/Landing";
import { NotFound } from "./pages/NotFound";
import { Dashboard } from "./pages/Dashboard";
import { Institutions } from "./pages/Institutions";
import { Properties } from "./pages/Properties";
import { PestControl } from "./pages/PestControl";
import { Invoices } from "./pages/Invoices";
import { InvoiceDetail } from "./pages/InvoiceDetail";
import { Students } from "./pages/Students";
import { Outstanding } from "./pages/Outstanding";
import { DemandLetter } from "./pages/DemandLetter";
import { Admin } from "./pages/Admin";
import { Team } from "./pages/Team";
import { Billing } from "./pages/Billing";
import { EmailInbox } from "./pages/EmailInbox";
import { FinancialStatements } from "./pages/FinancialStatements";
import { Payroll } from "./pages/Payroll";
import { PayslipDetail } from "./pages/PayslipDetail";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="page">Loading…</div>;
  if (!user) {
    // The bare root path doubles as the public marketing landing page for
    // signed-out visitors — every other in-app path still redirects to
    // login, same as before.
    if (location.pathname === "/") return <Landing />;
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/forgot-username" element={<ForgotUsername />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route
        path="/"
        element={
          <RequireAuth>
            <InstitutionProvider>
              <Layout />
            </InstitutionProvider>
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="institutions" element={<Institutions />} />
        <Route path="properties" element={<Properties />} />
        <Route path="pest-control" element={<PestControl />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="invoices/:id" element={<InvoiceDetail />} />
        <Route path="students" element={<Students />} />
        <Route path="outstanding" element={<Outstanding />} />
        <Route path="outstanding/demand-letter/:studentId" element={<DemandLetter />} />
        <Route path="admin" element={<Admin />} />
        <Route path="team" element={<Team />} />
        <Route path="billing" element={<Billing />} />
        <Route path="email-inbox" element={<EmailInbox />} />
        <Route path="financial-statements" element={<FinancialStatements />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="payroll/payslips/:id" element={<PayslipDetail />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
