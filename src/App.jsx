import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Is that avatar generated?</h1>
      <p>Many fake accounts use AI-generated faces. Check an avatar with the detector.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Generated avatars are not always malicious.</small></p>
    </main>
  );
}
