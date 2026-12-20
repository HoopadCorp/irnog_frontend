"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { Moon, Sun, Play, Pause } from "lucide-react";

export const animationSpeed = 0.75;

const Animation = createContext({ paused: false, reduce: true, toggle: () => {} });
export const useAnimation = () => useContext(Animation);

export function Appearance({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduce(media.matches);
    }
    sync();
    try {
      setPaused(localStorage.getItem("irnog-paused") === "yes");
    } catch {}
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  function toggle() {
    setPaused(!paused);
    try {
      localStorage.setItem("irnog-paused", paused ? "no" : "yes");
    } catch {}
  }
  return (
    <Animation.Provider value={{ paused, reduce, toggle }}>
      <Backdrop stopped={paused || reduce} />
      {children}
    </Animation.Provider>
  );
}

export function Controls() {
  const { paused, reduce, toggle } = useAnimation();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      const root = document.documentElement;
      if (!root.hasAttribute("data-manual")) root.dataset.theme = media.matches ? "dark" : "light";
      setDark(root.dataset.theme === "dark");
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  function flip() {
    const mode = dark ? "light" : "dark";
    document.documentElement.dataset.theme = mode;
    document.documentElement.dataset.manual = "";
    setDark(!dark);
    try {
      localStorage.setItem("irnog-theme", mode);
    } catch {}
  }
  return (
    <div className="tools">
      <button className="theme" aria-label={dark ? "حالت روشن" : "حالت تاریک"} onClick={flip}>
        <Moon size={19} />
        <Sun size={19} />
      </button>
      {!reduce && (
        <button
          className="motion"
          aria-label={paused ? "ادامهٔ پویانمایی شبکه" : "توقف پویانمایی شبکه"}
          onClick={toggle}
        >
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>
      )}
    </div>
  );
}

function Backdrop({ stopped }: { stopped: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const time = useRef(0);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const ctx = context;
    let width = 0,
      height = 0,
      frame = 0,
      last = 0;
    // Repeatable placement keeps the graph stable across pauses and page loads.
    const fraction = (x: number) => x - Math.floor(x);
    function draw() {
      const t = time.current;
      const light = document.documentElement.dataset.theme !== "dark";
      const small = width <= 800;
      const count = small ? 34 : Math.min(210, Math.ceil((width * height) / 13000));
      const range = small ? 143 : Math.max(205, Math.min(275, width / 12));
      const nodes = Array.from({ length: count }, (_, i) => {
        const x = width * fraction(0.02 + i * 0.618034) + 25 * Math.sin(t * 0.26 + i * 8);
        const y = height * fraction(0.04 + i * 0.414214) + 24 * Math.cos(t * 0.32 + i * 7);
        // Keep the middle quieter where most of the text sits.
        const edge = Math.min(1, Math.pow((x / width) * 2 - 1, 2));
        return {
          x,
          y,
          weight: light ? 0.18 + 0.82 * edge : 0.28 + 0.72 * Math.pow((x / width) * 2 - 1, 2),
        };
      });
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = light ? 1.25 : 1;
      nodes.forEach(({ x, y, weight }, i) => {
        for (let j = 0; j < i; j++) {
          const dx = nodes[j].x - x,
            dy = nodes[j].y - y;
          const d = dx * dx + dy * dy;
          if (d >= range * range) continue;
          const strength = light ? (weight + nodes[j].weight) * 0.27 : weight * 0.55;
          ctx.globalAlpha = (1 - d / (range * range)) * strength;
          ctx.strokeStyle = light ? "#1c4a7c" : "#568bc4";
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + dx, y + dy);
          ctx.stroke();
          if ((i + j) % 8 === 0) {
            const f = (t * 0.15 + i * 0.53) % 1;
            if (light) ctx.globalAlpha = Math.min(1, ctx.globalAlpha * 1.1);
            ctx.fillStyle = "#f47b20";
            ctx.beginPath();
            ctx.arc(x + dx * f, y + dy * f, light ? 2.8 : 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = weight * 0.8;
        ctx.fillStyle = light ? (i % 4 ? "#275d93" : "#f47b20") : i % 4 ? "#518cc8" : "#fa8737";
        ctx.beginPath();
        ctx.arc(x, y, (i % 4 ? 2 : 3) + (light ? 0.6 : 0), 0, Math.PI * 2);
        ctx.fill();
      });
    }
    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      element!.width = Math.round(width * scale);
      element!.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
    }
    function tick(now: number) {
      if (!last || now - last >= (width <= 800 ? 82 : 49)) {
        if (last) time.current += (animationSpeed * Math.min(120, now - last)) / 1000;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden && !stopped) frame = requestAnimationFrame(tick);
    }
    // A paused canvas still needs to repaint when the palette changes.
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    resize();
    sync();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      theme.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [stopped]);
  return <canvas ref={canvas} className="backdrop" aria-hidden="true" />;
}
