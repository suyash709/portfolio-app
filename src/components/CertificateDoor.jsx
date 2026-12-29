import { useState } from "react";
import "./CertificateDoor.css";

const certificates = [
  {
    title: "AI Internship",
    organization: "InAmigos Foundation",
    file: "/certificates/inamigos-ai-certificate.png",
    short: "AI",
    color: "purple",
  },
  {
    title: "Data Analytics Internship",
    organization: "CODEC",
    file: "/certificates/codec-data-analytics.pdf",
    short: "DA",
    color: "blue",
  },
  {
    title: "Python Programming Internship",
    organization: "GetIntern",
    file: "/certificates/getintern-python.pdf",
    short: "PY",
    color: "pink",
  },
];

function CertificateDoorCard({ certificate }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDoor = () => setIsOpen(!isOpen);

  return (
    <div className={`certificate-door-card ${certificate.color}`}>
      <div className={`door-scene ${isOpen ? "door-open" : ""}`}>
        <div className="door-frame">
          <div className="door-inside">
            <div className="certificate-content">
              <span>MY ACHIEVEMENT</span>
              <h3>{certificate.title}</h3>
              <p>{certificate.organization}</p>

              <a
                href={certificate.file}
                target="_blank"
                rel="noreferrer"
              >
                View Original Certificate →
              </a>
            </div>
          </div>

          <div
            className="door"
            onClick={toggleDoor}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleDoor();
              }
            }}
            aria-label={isOpen ? "Close certificate door" : "Open certificate door"}
          >
            <div className="door-panel">
              <div className="door-decoration">
                <span>{certificate.short}</span>
                <small>INTERNSHIP</small>
              </div>
              <div className="door-handle" />
            </div>
          </div>
        </div>
      </div>

      <h3 className="door-title">{certificate.title}</h3>
      <p className="door-organization">{certificate.organization}</p>

      <button className="door-action" onClick={toggleDoor}>
        {isOpen ? "Close Door" : "Open Door"}
      </button>
    </div>
  );
}

function CertificateDoor() {
  return (
    <div className="certificate-door-section">
      <h2>Featured Certificates</h2>
      <p>Open the doors to explore my achievements.</p>

      <div className="certificate-doors-grid">
        {certificates.map((certificate) => (
          <CertificateDoorCard
            key={certificate.file}
            certificate={certificate}
          />
        ))}
      </div>
    </div>
  );
}

export default CertificateDoor;