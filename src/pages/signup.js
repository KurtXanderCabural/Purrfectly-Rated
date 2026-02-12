import { useNavigate } from "react-router-dom";
import "./login.css";
import "./signup.css";
import catImage from "./img/cat.png";

function Signup() {
  const navigate = useNavigate();

  const createUser = async (user) => {
    await fetch(`/api/users/create/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
  };

  const handleOnSignUp = async () => {
    const username = document.getElementById("username")?.value || "";
    const email = document.getElementById("email")?.value || "";
    const password = document.getElementById("password")?.value || "";
    const confirmPassword =
      document.getElementById("confirmPassword")?.value || "";

    if (password !== confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    const user = {
      username,
      email,
      password,
    };

    try {
      await createUser(user);
      navigate("/login");
    } catch (e) {
      console.error(e);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div className="signupPage">
      <main className="signupmain">
        {/* Left image panel (desktop/tablet). On mobile, becomes a top banner. */}
        <div className="signupSide">
          <img
            src={catImage}
            alt="Cat"
            className="signupSide__img"
            loading="eager"
          />
        </div>

        {/* Form card */}
        <section className="signupcontent" aria-label="Sign up form">
          <button
            type="button"
            className="signupClose"
            aria-label="Close"
            onClick={() => navigate("/")}
          >
            <i
              className="fa-solid fa-x fa-xl"
              style={{ color: "rgb(182, 106, 29)" }}
            />
          </button>

          <h1>Sign Up</h1>
          <hr className="signupHr" />

          <div className="signupform">
            <input type="text" id="username" placeholder="Username" />
            <input type="email" id="email" placeholder="Email" />
            <input type="password" id="password" placeholder="Password" />
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm Password"
            />

            <div className="signup_button">
              <button type="button" onClick={handleOnSignUp}>
                Sign Up
              </button>
            </div>
          </div>

          <div className="signupterms">
            <span>Already Have Account?</span>&nbsp;
            <button
              type="button"
              className="signupLink"
              onClick={() => navigate("/login")}
            >
              <b>Sign in</b>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Signup;
