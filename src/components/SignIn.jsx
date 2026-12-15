import { useActionState } from "react";
import { useAuth } from "../context/Authcontext";
import { useNavigate, Link } from "react-router";

const Signin = () => {
  const { signInUser } = useAuth();
  const navigate = useNavigate();
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      //extract form data
      const email = formData.get("email");
      const password = formData.get("password");

      const { success, error, data } = await signInUser(email, password);

      if (error) {
        return new Error(error);
      }

      if (success && data?.session) {
        console.log("Success logged in");
        navigate("/dashboard");
        return null;
      }
    },
    null,
  );
  return (
    <>
      <div className="sign-form-container">
        <form
          action={submitAction}
          aria-label="Sign in form"
          aria-describedby="form-description"
        >
          <div id="form-description" className="sr-only">
            Use this form to sign in to your account. Enter your email and
            password.
          </div>

          <h2 className="form-title">Sign in</h2>
          <p>
            Don't have an account yet?{" "}
            <Link className="form-link" to="/signup">
              Sign up
            </Link>
          </p>

          <label htmlFor="email">Email</label>
          <input
            className="form-input"
            type="email"
            name="email"
            id="email"
            placeholder=""
            required
            aria-required="true"
            //aria-invalid=
            //aria-describedby=
            disabled={isPending}
          />

          <label htmlFor="password">Password</label>
          <input
            className="form-input"
            type="password"
            name="password"
            id="password"
            placeholder=""
            required
            aria-required="true"
            //aria-invalid=
            //aria-describedby=
            disabled={isPending}
          />

          <button
            type="submit"
            className="form-button"
            //className=
            //aria-busy=
          >
            {isPending ? "Signing in..." : " Sign In"}
          </button>

          {error && <>{error.message}</>}
        </form>
      </div>
    </>
  );
};

export default Signin;
