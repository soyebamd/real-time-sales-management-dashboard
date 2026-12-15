import { useState } from "react";
import { useAuth } from "../context/Authcontext";
import { useNavigate } from "react-router";

function Header() {
  const { session, singOut } = useAuth();
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  console.log(session == null);

  async function singOutFunction(e) {
    e.preventDefault();

    // console.log(await singOut());

    const { success, error } = await singOut();

    if (success) {
      console.log("handle root according ot session", session);
      navigate("/signin");
    } else {
      console.error(error.message);
      setError(error.message);
    }
  }
  return (
    <>
      <header role="banner" aria-label="Dashboard header">
        <h2>
          Logged in as:{" "}
          {session != null ? session?.user?.email : session?.user?.role}{" "}
        </h2>
        <button onClick={singOutFunction}>
          {" "}
          {session != null ? "SingOut" : "SignIn"}{" "}
        </button>

        <h1>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: "8px" }}
            aria-hidden="true"
            role="img"
            aria-label="Dashboard icon"
          >
            <path
              d="M12 2v8M12 14v8M4.93 4.93l5.66 5.66M13.41 13.41l5.66 5.66M2 12h8M14 12h8M4.93 19.07l5.66-5.66M13.41 10.59l5.66-5.66"
              stroke="#29d952"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Sales Team Dashboard</span>{" "}
          {error && <>issue to logout and {error.message}</>}
        </h1>
      </header>
    </>
  );
}

export default Header;
