import { useEffect, useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion.js";
import "./Terminal.css";

// Séquence affichée. Simulation visuelle : ce n'est pas un vrai scan.
const SEQUENCE = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "mba-joseph-benjamin" },
  { type: "cmd", text: "cat role.txt" },
  { type: "out", text: "Junior DevSecOps Engineer | Cloud · Infrastructure · Automation" },
  { type: "cmd", text: "security-scan --target=self --status" },
  { type: "out", text: "[1/4] docker........... OK" },
  { type: "out", text: "[2/4] kubernetes (k3s).. OK" },
  { type: "out", text: "[3/4] iptables rules.... OK" },
  { type: "out", text: "[4/4] siem monitor...... OK" },
  { type: "ok", text: "STATUS: OPERATIONAL — LEARNING IN PROGRESS" },
];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function Terminal() {
  const reduced = useReducedMotion();
  const [lines, setLines] = useState([]); // [{type, text, shown}]
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduced) {
      setLines(SEQUENCE.map((l) => ({ ...l, shown: l.text })));
      setDone(true);
      return;
    }
    let cancelled = false;
    setLines([]);
    setDone(false);
    (async () => {
      for (let i = 0; i < SEQUENCE.length; i++) {
        const l = SEQUENCE[i];
        if (l.type === "cmd") {
          for (let n = 1; n <= l.text.length; n++) {
            if (cancelled) return;
            setLines((prev) => [...prev.slice(0, i), { ...l, shown: l.text.slice(0, n) }]);
            await wait(26);
          }
          await wait(180);
        } else {
          if (cancelled) return;
          setLines((prev) => [...prev.slice(0, i), { ...l, shown: l.text }]);
          await wait(l.type === "ok" ? 260 : 120);
        }
      }
      if (!cancelled) setDone(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  return (
    <div
      className="terminal"
      role="img"
      aria-label="Terminal montrant une simulation de scan de sécurité du profil"
    >
      <div className="terminal-bar">
        <span className="r" />
        <span className="y" />
        <span className="g" />
        <span className="title">benRootOps@devsecops:~</span>
      </div>
      <div className="terminal-body">
        {lines.map((l, i) =>
          l.type === "cmd" ? (
            <div key={i} className="line">
              <span className="prompt">mba@devsecops</span>
              <span className="path">:~$</span> {l.shown}
            </div>
          ) : l.type === "ok" ? (
            <div key={i} className="line ok">✔ {l.shown}</div>
          ) : (
            <div key={i} className="line out">{l.shown}</div>
          ),
        )}
        {done && <span className="cursor" />}
      </div>
    </div>
  );
}
