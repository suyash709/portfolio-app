import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import "./Scene3D.css";

function Particles() {
  const ref = useRef();

  const positions = Array.from({ length: 180 }, () => [
    (Math.random() - 0.5) * 9,
    (Math.random() - 0.5) * 7,
    (Math.random() - 0.5) * 5
  ]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length}
          array={new Float32Array(positions.flat())}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#67e8f9"
        size={0.035}
        transparent
        opacity={0.8}
      />
    </points>
  );
}

function AICore() {
  const group = useRef();
  const core = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  const [hovered, setHovered] = useState(false);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!group.current) return;

    if (!dragging.current) {
      group.current.rotation.y += delta * 0.12;
    }

    if (core.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.035;
      const target = hovered ? 1.22 : pulse;
      const scale = core.current.scale.x;
      const next = scale + (target - scale) * 4 * delta;
      core.current.scale.setScalar(next);
    }

    if (ring1.current) ring1.current.rotation.z += delta * 0.35;
    if (ring2.current) ring2.current.rotation.x += delta * 0.28;
    if (ring3.current) ring3.current.rotation.y -= delta * 0.4;
  });

  const onDown = (e) => {
    e.stopPropagation();
    dragging.current = true;
    last.current = { x: e.clientX, y: e.clientY };
    setHovered(true);
  };

  const onMove = (e) => {
    if (!dragging.current || !group.current) return;

    group.current.rotation.y += (e.clientX - last.current.x) * 0.01;
    group.current.rotation.x += (e.clientY - last.current.y) * 0.01;

    last.current = { x: e.clientX, y: e.clientY };
  };

  const onUp = () => {
    dragging.current = false;
  };

  return (
    <group ref={group}>
      <mesh
        ref={core}
        onPointerOver={(e) => {
          if (e.pointerType !== "touch") setHovered(true);
        }}
        onPointerOut={(e) => {
          if (e.pointerType !== "touch" && !dragging.current) {
            setHovered(false);
          }
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <icosahedronGeometry args={[1.25, 4]} />
        <meshStandardMaterial
          color="#4338ca"
          emissive="#2563eb"
          emissiveIntensity={hovered ? 2.5 : 1.2}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[1.29, 2]} />
        <meshBasicMaterial
          color="#67e8f9"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh ref={ring1} rotation={[0.7, 0, 0]}>
        <torusGeometry args={[1.75, 0.025, 12, 120]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#06b6d4"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={ring2} rotation={[1.2, 0.5, 0.4]}>
        <torusGeometry args={[2, 0.018, 12, 120]} />
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={ring3} rotation={[0.3, 1, 0.7]}>
        <torusGeometry args={[2.2, 0.012, 12, 120]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={2}
        />
      </mesh>

      <pointLight color="#22d3ee" intensity={12} distance={5} />
    </group>
  );
}

const englishText =
  "Hello! Welcome to Suyash Pandey's portfolio. I am Suyash Assistant, your AI portfolio guide. You can explore the About section to know Suyash, Skills to discover his technical abilities, Projects to see his work, Certificates to explore his achievements, and Contact to connect with him. Feel free to explore. Thank you for visiting!";

const hindiText =
  "नमस्ते! सुयश पांडे के पोर्टफोलियो में आपका स्वागत है। मैं सुयश असिस्टेंट, आपका एआई पोर्टफोलियो गाइड हूँ। आप अबाउट सेक्शन में उनके बारे में, स्किल्स में उनकी तकनीकी क्षमताओं, प्रोजेक्ट्स में उनके काम और सर्टिफिकेट्स में उनकी उपलब्धियों को देख सकते हैं। उनसे जुड़ने के लिए कॉन्टैक्ट सेक्शन पर जाएँ। धन्यवाद!";

export default function Scene3D() {
  const [status, setStatus] = useState("initializing");
  const [showEnable, setShowEnable] = useState(false);
  const started = useRef(false);

  const speakIntro = () => {
    if (!("speechSynthesis" in window)) {
      setStatus("Voice not supported");
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const english = new SpeechSynthesisUtterance(englishText);
    english.lang = "en-IN";
    english.rate = 0.95;

    const hindi = new SpeechSynthesisUtterance(hindiText);
    hindi.lang = "hi-IN";
    hindi.rate = 0.9;

    english.onend = () => synth.speak(hindi);

    hindi.onend = () => {
      setStatus("Ready");
      setShowEnable(true);
    };

    english.onerror = () => setStatus("Ready");
    hindi.onerror = () => setStatus("Ready");

    setStatus("Speaking");
    setShowEnable(false);
    synth.speak(english);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!started.current) {
        started.current = true;
        speakIntro();
        setShowEnable(true);
      }
    }, 1200);

    return () => {
      clearTimeout(timer);
      window.speechSynthesis?.cancel();
    };
  }, []);

  return (
    <div className="jarvis-container">
      <div className="jarvis-heading">
        <span className="jarvis-dot" />
        S.U.Y.A.S.H AI ASSISTANT
      </div>

      <div className="jarvis-sphere">
        <Canvas camera={{ position: [0, 0, 6.5], fov: 40 }}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[3, 4, 5]} intensity={2.5} />
          <pointLight
            position={[-3, -2, 2]}
            color="#8b5cf6"
            intensity={12}
          />
          <Particles />
          <AICore />
          <Environment preset="city" />
        </Canvas>
      </div>

      <div className="jarvis-info">
        <h3>Welcome! I am Suyash Assistant.</h3>
        <p>
          Your AI portfolio guide. Explore About, Skills,
          Projects, Certificates and Contact.
        </p>

        <span className="jarvis-status">
          ● {status === "initializing" ? "Initializing..." : status}
        </span>

        {showEnable && (
          <button
            className="jarvis-voice-button"
            onClick={speakIntro}
          >
            🔊 Enable Voice / Replay Introduction
          </button>
        )}
      </div>
    </div>
  );
}