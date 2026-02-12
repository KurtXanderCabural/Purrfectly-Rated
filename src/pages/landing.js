import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./landing.css";
import logoImage from "./img/logo.png";
import petImage from "./img/image.png";
import foodImage from "./img/food.png";
import bowlImage from "./img/bowl.png";
import boneImage from "./img/bone.png";
import cageImage from "./img/petcage.png";

function Landing() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 640) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="landingbody">
      {/* Right-side drawer overlay */}
      <div
        className={`navOverlay ${menuOpen ? "is-open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />

      <aside
        className={`navDrawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
        aria-label="Mobile menu"
      >
        <div className="navDrawer__header">
          <span className="navDrawer__title">Menu</span>
          <button
            type="button"
            className="navDrawer__close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button>
        </div>

        <ul className="navDrawer__links">
          <li onClick={() => go("/login")}>Home</li>
          <li onClick={() => setMenuOpen(false)}>About Us</li>
          <li onClick={() => setMenuOpen(false)}>Collections</li>
          <li onClick={() => setMenuOpen(false)}>Gallery</li>
        </ul>

        <div className="navDrawer__footer">
          <button
            type="button"
            className="navDrawer__profile"
            onClick={() => go("/login")}
          >
            <i className="fa fa-user transparent-icon" />
            <span>Profile</span>
          </button>
        </div>
      </aside>

      <nav className="landingnav">
        <div
          className="logo"
          onClick={() => navigate("/")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/");
          }}
        >
          <img src={logoImage} alt="PurrfectlyRated Logo" />
          <h1>
            Purrfectly<span className="rated">Rated</span>
          </h1>
        </div>

        {/* Desktop nav links (kept as-is for desktop look) */}
        <ul className="navLinksDesktop">
          <li onClick={() => navigate("/login")}>Home</li>
          <li>About Us</li>
          <li>Collections</li>
          <li>Gallery</li>
        </ul>

        {/* Desktop icons (kept as-is for desktop look) */}
        <div className="icons iconsDesktop">
          <a href="/login/" id="user-icon" aria-label="Profile">
            <i className="fa fa-user transparent-icon" />
          </a>
        </div>

        {/* Mobile right controls: profile + hamburger (right side) */}
        <div className="navRightMobile">
          <button
            type="button"
            className="iconBtnMobile"
            aria-label="Profile"
            onClick={() => navigate("/login")}
          >
            <i className="fa fa-user transparent-icon" />
          </button>

          <button
            type="button"
            className="navToggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <main>
        <section>
          <div className="first">
            <div className="intro">
              <h1>Paws &amp; Applause:</h1>
              <h1>Elevating Pet Product</h1>
              <h1>Experiences!</h1>
              <span>
                Our go-to destination for insightful and comprehensive reviews
              </span>
              <br />
              <button
                className="signUpNowButton"
                onClick={() => navigate("/signup")}
              >
                Sign Up Now!
              </button>
            </div>
            <img src={petImage} alt="This is pets!" />
          </div>
        </section>

        <section className="second">
          <div className="parent--container">
            <div className="container">
              <img src={cageImage} alt="This is petcage!" />
              <div className="description">
                <div className="info">
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <span>(124)</span>
                  <i className="far fa-heart" />
                </div>
              </div>
            </div>

            <div className="container">
              <img src={bowlImage} alt="This is pet bowl!" />
              <div className="description">
                <div className="info">
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="far fa-star" />
                  <span>(200)</span>
                  <i className="far fa-heart" />
                </div>
              </div>
            </div>

            <div className="container">
              <img src={foodImage} alt="This is pet food!" />
              <div className="description">
                <div className="info">
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <span>(604)</span>
                  <i className="far fa-heart" />
                </div>
              </div>
            </div>

            <div className="container">
              <img src={boneImage} alt="This is pet bone!" />
              <div className="description">
                <div className="info">
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="fa fa-star" />
                  <i className="far fa-star" />
                  <i className="far fa-star" />
                  <span>(176)</span>
                  <i className="far fa-heart" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Landing;
