import { createBrowserRouter } from "react-router";
import Signin from "./components/signIn";
import Header from "./components/Header";
import Dashboard from "./routes/Dashboard";
import Signup from "./components/Signup";
import RootRedirct from "./context/RootRedirct";
import AuthDashboard from "./context/Authdashboard";

export const router = createBrowserRouter([
  { path: "/", element: <RootRedirct /> },
  {
    path: "/signin",
    element: <Signin />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/dashboard",
    element: (
      <AuthDashboard>
        <Header />
        <Dashboard />
      </AuthDashboard>
    ),
  },
]);
