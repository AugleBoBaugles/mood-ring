import { useEffect, useMemo, useState } from "react";
import "./App.css";

const MOODS = [
  {
    id: "calm",
    label: "Calm",
    emoji: "🫧",
    colors: { bg: "#0b1220", card: "#111a2b", text: "#e7eefc", accent: "#7dd3fc" },
    advice: [
      "Slow is smooth. Smooth is fast.",
      "Drink water like a responsible houseplant.",
      "You’re allowed to do one thing at a time."
    ],
  },
  {
    id: "focus",
    label: "Focused",
    emoji: "🎯",
    colors: { bg: "#0f172a", card: "#111c33", text: "#e5e7eb", accent: "#a7f3d0" },
    advice: [
      "Start ugly. Improve later.",
      "If it’s worth doing, it’s worth doing badly first.",
      "One tiny commit beats a perfect plan."
    ],
  },
  {
    id: "chaos",
    label: "Chaos",
    emoji: "🌪️",
    colors: { bg: "#140a1a", card: "#1f0f29", text: "#f5eaff", accent: "#f472b6" },
    advice: [
      "You are not behind; time is fake and everyone is winging it.",
      "Make it fun, then make it good.",
      "Do the smallest possible version, then stop."
    ],
  },
  {
    id: "goblin",
    label: "Fermented Goblin Energy",
    emoji: "🧪",
    colors: { bg: "#08140f", card: "#0d1f17", text: "#ecfdf5", accent: "#34d399" },
    advice: [
      "Gremlin mode: acceptable in controlled doses.",
      "If it’s dumb but it works, it’s not dumb.",
      "Scurry toward the tiny win."
    ],
  },
];

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export default function App() {
  const [moodId, setMoodId] = useState(() => localStorage.getItem("mood-ring:mood") || "calm");

  const mood = useMemo(() => MOODS.find(m => m.id === moodId) ?? MOODS[0], [moodId]);
  const [advice, setAdvice] = useState(() => pickRandom(mood.advice));

  useEffect(() => {
    localStorage.setItem("mood-ring:mood", moodId);
  }, [moodId]);

  useEffect(() => {
    // Update CSS variables for theming
    const root = document.documentElement;
    root.style.setProperty("--bg", mood.colors.bg);
    root.style.setProperty("--card", mood.colors.card);
    root.style.setProperty("--text", mood.colors.text);
    root.style.setProperty("--accent", mood.colors.accent);

    // New advice whenever mood changes
    setAdvice(pickRandom(mood.advice));
  }, [mood]);

  const copy = async () => {
    const text = `Mood: ${mood.label} ${mood.emoji}\nAdvice: ${advice}`;
    await navigator.clipboard.writeText(text);
  };

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1 className="title">Mood Ring</h1>
          <p className="subtitle">Pick a vibe. Let your UI match your brain.</p>
        </div>

        <div className="current">
          <div className="pill">
            <span className="emoji">{mood.emoji}</span>
            <span className="pillText">{mood.label}</span>
          </div>
          <button className="btn" onClick={() => setAdvice(pickRandom(mood.advice))}>
            New advice
          </button>
          <button className="btn ghost" onClick={copy}>
            Copy
          </button>
        </div>
      </header>

      <main className="grid">
        {MOODS.map(m => (
          <button
            key={m.id}
            className={`card ${m.id === moodId ? "active" : ""}`}
            onClick={() => setMoodId(m.id)}
          >
            <div className="cardTop">
              <span className="cardEmoji">{m.emoji}</span>
              <span className="cardLabel">{m.label}</span>
            </div>
            <div className="swatches">
              <span style={{ background: m.colors.bg }} />
              <span style={{ background: m.colors.card }} />
              <span style={{ background: m.colors.accent }} />
            </div>
          </button>
        ))}
      </main>

      <section className="advice">
        <div className="adviceInner">
          <div className="adviceTitle">Cosmic advice</div>
          <div className="adviceText">{advice}</div>
        </div>
      </section>

      <footer className="footer">
        <span>Saved locally • No account • No backend</span>
      </footer>
    </div>
  );
}
