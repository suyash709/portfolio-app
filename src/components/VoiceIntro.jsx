import { useEffect, useState } from "react";
import "./VoiceIntro.css";

export default function VoiceIntro() {
  const [status, setStatus] = useState("idle");

  const englishText =
    "Hello! Welcome to my portfolio. I am Suyash Pandey, a BCA student at Integral University, Lucknow. I am interested in Data Analytics, Python Development and Artificial Intelligence. I enjoy working with data, exploring technology and building new projects. Thank you for visiting my portfolio.";

  const hindiText =
    "नमस्ते! मेरे पोर्टफोलियो में आपका स्वागत है। मेरा नाम सुयश पांडे है। मैं इंटीग्रल यूनिवर्सिटी, लखनऊ में बीसीए का छात्र हूँ। मेरी रुचि डेटा एनालिटिक्स, पाइथन डेवलपमेंट और आर्टिफिशियल इंटेलिजेंस में है। मेरा पोर्टफोलियो देखने के लिए धन्यवाद।";

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speakIntro = () => {
    const synth = window.speechSynthesis;

    if (!("speechSynthesis" in window)) {
      alert("Your browser does not support voice playback.");
      return;
    }

    synth.cancel();

    const english = new SpeechSynthesisUtterance(englishText);
    english.lang = "en-IN";
    english.rate = 0.95;
    english.pitch = 1;

    const hindi = new SpeechSynthesisUtterance(hindiText);
    hindi.lang = "hi-IN";
    hindi.rate = 0.9;
    hindi.pitch = 1;

    english.onend = () => {
      synth.speak(hindi);
    };

    hindi.onend = () => {
      setStatus("idle");
    };

    english.onerror = () => setStatus("idle");
    hindi.onerror = () => setStatus("idle");

    setStatus("playing");
    synth.speak(english);
  };

  const pauseIntro = () => {
    window.speechSynthesis.pause();
    setStatus("paused");
  };

  const resumeIntro = () => {
    window.speechSynthesis.resume();
    setStatus("playing");
  };

  const stopIntro = () => {
    window.speechSynthesis.cancel();
    setStatus("idle");
  };

  return (
    <div className="voice-intro">
      <div className="voice-orb">
        <span>🎙️</span>
      </div>

      <h3>Meet Suyash</h3>
      <p>Listen to my introduction in English and Hindi.</p>

      <div className="voice-controls">
        {status === "idle" && (
          <button onClick={speakIntro}>
            ▶ Listen to Introduction
          </button>
        )}

        {status === "playing" && (
          <>
            <button onClick={pauseIntro}>⏸ Pause</button>
            <button onClick={stopIntro}>⏹ Stop</button>
          </>
        )}

        {status === "paused" && (
          <>
            <button onClick={resumeIntro}>▶ Resume</button>
            <button onClick={stopIntro}>⏹ Stop</button>
          </>
        )}
      </div>

      <span className="voice-status">
        {status === "playing" && "● Playing introduction..."}
        {status === "paused" && "● Introduction paused"}
      </span>
    </div>
  );
}