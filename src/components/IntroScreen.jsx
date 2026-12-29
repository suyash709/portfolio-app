import { useState } from "react";
import "./IntroScreen.css";

function IntroScreen({ onEnter }) {
  const [opening, setOpening] = useState(false);

  const handleEnter = () => {
    if (opening) return;

    setOpening(true);

    setTimeout(() => {
      onEnter();
    }, 1400);
  };

  return (
    <section
      className={`intro-screen ${opening ? "opening" : ""}`}
    >
      <img
        className="intro-background"
        src="/images/portfolio-intro.png"
        alt="Suyash portfolio entrance"
      />

      <div className="intro-overlay">
        <p className="intro-welcome">WELCOME TO MY WORLD</p>
        <h1>Suyash Pandey</h1>
        <h2>Data Analyst & Python Developer</h2>

        <button
          onClick={handleEnter}
          disabled={opening}
          aria-label="Enter Portfolio"
        >
          {opening ? "Entering..." : "Enter Portfolio →"}
        </button>
      </div>
    </section>
  );
}

export default IntroScreen;