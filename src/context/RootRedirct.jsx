import { useAuth } from "../context/Authcontext";
import { Navigate } from "react-router";

const RootRedirct = () => {
  const { session } = useAuth();

  if (session === undefined) {
    return <>Loading...</>;
  }

  console.log("session works", session);

  console.log(session, "session details");

  return session ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />;
};

export default RootRedirct;
