import { useAuth } from "./Authcontext";

import { Navigate } from "react-router";

export default function AuthDashboard({ children }) {
  const { session } = useAuth();

  if (session === undefined) return <>Loading...</>;

  return <>{session ? children : <Navigate to="/signin" />}</>;
}
