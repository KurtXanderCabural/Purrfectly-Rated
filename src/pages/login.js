import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
import dogImage from "./img/dog.png";

function Login() {
  const navigate = useNavigate();

  const [userList, setUserList] = useState([]);

  useEffect(() => {
    getUserList();
    const currentUser = userList.find((user) => user.isCurrentUser);
    if (currentUser) {
      navigate("/home");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userList]);

  const getUserList = async () => {
    try {
      const response = await fetch("/api/users/");
      const data = await response.json();
      setUserList(data);
    } catch (error) {
      console.error("Error fetching user list:", error);
    }
  };

  const updateUser = async (user) => {
    try {
      await fetch(`/api/users/${user.id}/update/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const onSignIn = () => {
    const email = document.getElementById("email")?.value || "";
    const password = document.getElementById("password")?.value || "";

    const matchingUsers = userList.filter(
      (user) => user.username === email && user.password === password
    );

    if (matchingUsers.length > 0) {
      const user = matchingUsers[0];
      user.isCurrentUser = true;

      updateUser(user);
      navigate("/profile");
    } else {
      console.log("Users not found or incorrect password.");
    }
  };

  return (
    <div className="loginPage">
      <main className="loginLayout">
        {/* Left image panel (desktop/tablet). On mobile, becomes a top banner. */}
        <div className="loginSide">
          <img
            className="loginSide__img"
            src={dogImage}
            alt="Happy Dog"
            loading="eager"
          />
        </div>

        {/* Form card */}
        <section className="logincontent" aria-label="Sign in form">
          <button
            type="button"
            className="loginClose"
            aria-label="Close"
            onClick={() => navigate("/")}
          >
            <i
              className="fa-solid fa-x fa-xl"
              style={{ color: "rgb(182, 106, 29)" }}
            />
          </button>

          <h1>Sign in</h1>
          <hr className="loginHr" />

          <div className="loginlogo" aria-label="Social login links">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook fa-sm" />
            </a>
            <a
              href="https://accounts.google.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Google"
            >
              <i className="fa-brands fa-google fa-sm" />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
            >
              <i className="fa-brands fa-twitter fa-sm" />
            </a>
          </div>

          <p className="loginsignin">Or Sign in To Continue</p>

          <div className="loginform">
            <input
              id="email"
              name="email"
              type="text"
              placeholder="Username"
              required
              autoComplete="username"
            />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              required
              autoComplete="current-password"
            />

            <div className="loginremember">
              <label className="rememberLeft">
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>

              <a
                className="forgotRight"
                href="https://example.com/forgot-password"
                target="_blank"
                rel="noreferrer"
              >
                Forgot Password?
              </a>
            </div>

            <div className="login_button">
              <button type="button" onClick={onSignIn}>
                Sign In
              </button>
            </div>
          </div>

          <div className="signupterms">
            <span>Don't have an Account?</span>&nbsp;
            <button
              type="button"
              className="loginLink"
              onClick={() => navigate("/signup")}
            >
              <b>Sign Up</b>
            </button>
          </div>

          <div className="loginterms">
            <a href="https://example.com/terms" target="_blank" rel="noreferrer">
              <span>
                <b>Terms &amp; Conditions</b>
              </span>
            </a>

            <a
              href="https://example.com/privacy"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                <b>Privacy Policy</b>
              </span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Login;
