"use client";

import { animationSpeed, useAnimation } from "./appearance";
import { useEffect, useRef, useState } from "react";

import snapshot from "../lib/iran-paths.json";
import { rotatePaths } from "../lib/rotation.mjs";

type Point = [number, number];
const mobileCount = 18;
const anchors: Point[] = [
  [42, 151],
  [97, 310],
  [87, 88],
  [157, 225],
  [178, 44],
  [244, 372],
  [311, 63],
  [378, 333],
  [451, 92],
  [485, 245],
  [542, 167],
  [487, 369],
  [339, 412],
  [89, 408],
  [24, 243],
  [531, 38],
  [551, 321],
  [34, 30],
  [145, 132],
  [232, 105],
  [381, 146],
  [435, 194],
  [161, 340],
  [414, 408],
];
// Two layouts for the same five hops. Only the active layout carries labels.
const routes = [
  [14, 2, 6, 8, 10],
  [14, 1, 5, 7, 10],
];
const offsets = new Map<number, Point>([
  [14, [40, -27]],
  [2, [0, 24]],
  [6, [0, 24]],
  [8, [0, -26]],
  [10, [-36, 30]],
  [1, [-12, 32]],
  [5, [-12, 31]],
  [7, [20, 34]],
]);
// Describe validation steps without implying a verdict for an observed ASN.
const phases = ["BGP · UPDATE", "RPKI · ROA", "ROV · Origin check", "ASPA · Provider check"];
const slotDuration = 6;

function trace(points: Point[], route: number[]) {
  return "M" + route.map((i) => points[i].join(" ")).join("L");
}
// Group links by intensity so a frame updates only four SVG paths.
function links(points: Point[]) {
  // A slightly larger connection radius keeps the sparse graph connected.
  const radius = points.length === mobileCount ? 198 : 186;
  const paths = ["", "", "", ""];
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    for (let j = 0; j < i; j++) {
      const [u, v] = points[j];
      const d = Math.hypot(x - u, y - v);
      if (d < radius)
        paths[Math.min(3, Math.floor((radius - d) / 34))] += "M" + x + " " + y + "L" + u + " " + v;
    }
  }
  return paths;
}
export function Network() {
  const ref = useRef<SVGSVGElement>(null);
  const elapsed = useRef(0);
  const [stepIndex, setStepIndex] = useState(0);
  const slotIndex = Math.floor(stepIndex / 2);
  const showPath = stepIndex % 2 === 1;
  const [path, setPath] = useState<number[]>([]);
  const rotation = useRef<ReturnType<typeof rotatePaths> | null>(null);
  const lastSlot = useRef(-1);
  const active = slotIndex % routes.length;
  const { paused, reduce } = useAnimation();
  const event = phases[slotIndex % phases.length];
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    const narrow = matchMedia("(max-width: 800px)");
    const dots = svg.querySelectorAll<SVGGElement>(".dot");
    const edges = svg.querySelectorAll<SVGPathElement>(".edges");
    const packets = svg.querySelectorAll<SVGGElement>(".packet");
    const labels = svg.querySelectorAll<SVGGElement>(".asLabel");
    const wires = svg.querySelectorAll<SVGPathElement>(".wire");
    const outer = svg.querySelector<SVGPathElement>(".outerNodes")!;
    const grid = svg.querySelector<SVGRectElement>(".surface")!;
    let extra: Point[] = [];
    let previous = -1;
    let visible = false,
      frame = 0,
      last = 0;
    let pointer: Point | null = null;
    function draw(time: number) {
      const next = Math.floor((time * 2) / slotDuration);
      if (next !== previous) {
        previous = next;
        const slot = Math.floor(time / slotDuration);
        if (slot !== lastSlot.current) {
          lastSlot.current = slot;
          rotation.current ??= rotatePaths(snapshot.paths);
          setPath(rotation.current.next().value);
        }
        setStepIndex(next);
      }
      const count = narrow.matches ? mobileCount : anchors.length;
      const points = anchors
        .slice(0, count)
        .concat(extra)
        .map(([x, y], i): Point => {
          if (offsets.has(i))
            return [x + 5 * Math.sin(time * 0.65 + i), y + 4 * Math.cos(time * 0.56 + i)];
          const dx = pointer ? pointer[0] - x : 0,
            dy = pointer ? pointer[1] - y : 0;
          const attraction = Math.max(0, 1 - Math.hypot(dx, dy) / 135) * 0.32;
          return [
            Math.round(
              (x + 17 * Math.sin(time * (0.44 + (i % 5) * 0.08) + i * 2.3) + dx * attraction) * 10,
            ) / 10,
            Math.round(
              (y + 15 * Math.cos(time * (0.51 + (i % 4) * 0.09) + i * 3.6) + dy * attraction) * 10,
            ) / 10,
          ];
        });
      dots.forEach((dot, i) => {
        if (i < count) dot.setAttribute("transform", "translate(" + points[i] + ")");
      });
      const route = routes[Math.floor(time / slotDuration) % routes.length];
      route.forEach((node, i) => {
        const [dx, dy] = offsets.get(node)!;
        labels[i].setAttribute(
          "transform",
          `translate(${points[node][0] + dx} ${points[node][1] + dy})`,
        );
      });
      if (extra.length)
        outer.setAttribute(
          "d",
          points
            .slice(count)
            .map(([x, y]) => "M" + x + " " + y + "h.01")
            .join(""),
        );
      links(points).forEach((path, i) => edges[i].setAttribute("d", path));
      routes.forEach((route, i) => {
        wires[i].setAttribute("d", trace(points, route));
        const pos =
          (((time % slotDuration) * 2 * (route.length - 1)) / slotDuration) % (route.length - 1);
        const step = Math.floor(pos),
          f = pos - step;
        const [x, y] = points[route[step]],
          [u, v] = points[route[step + 1]];
        packets[i].setAttribute(
          "transform",
          "translate(" + (x + (u - x) * f) + " " + (y + (v - y) * f) + ")",
        );
        packets[i].setAttribute("opacity", String(Math.min(1, pos * 4, (route.length - 1 - pos) * 4)));
      });
    }
    function tick(now: number) {
      const interval = 1000 / (narrow.matches ? 20 : 30);
      if (!last || now - last >= interval - 0.5) {
        if (last) elapsed.current += (animationSpeed * Math.min(now - last, 100)) / 1000;
        last = now;
        draw(elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;

      if (reduce || paused || document.hidden || !visible) return;
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(svg);
    // Extend the graph horizontally without stretching the logo or its routing labels.
    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!height) return;
      const margin = Math.max(0, ((450 * width) / height - 580) / 2);
      svg.setAttribute("viewBox", [-margin, 0, 580 + 2 * margin, 450].join(" "));
      grid.setAttribute("x", String(-margin));
      grid.setAttribute("width", String(580 + 2 * margin));
      extra = [];
      const columns = Math.min(8, Math.floor(margin / 68));
      for (let col = 0; col < columns; col++) {
        const offset = ((col + 0.62) * margin) / columns;
        for (let row = 0; row < 4; row++) {
          const y = 55 + row * 112 + 18 * Math.sin(row * 7 + col * 4);
          extra.push([-offset, y], [580 + offset, 450 - y]);
        }
      }
      outer.removeAttribute("d");
      draw(elapsed.current);
    });
    size.observe(svg);
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse" || paused || reduce) return;
      const matrix = (e.currentTarget as SVGSVGElement).getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
      pointer = [point.x, point.y];
    }
    function leave() {
      pointer = null;
    }
    svg.addEventListener("pointermove", move);
    svg.addEventListener("pointerleave", leave);

    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      svg.removeEventListener("pointermove", move);
      svg.removeEventListener("pointerleave", leave);

      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reduce]);
  return (
    <div
      className="network"
      data-route={active}
      data-path={showPath}
      role="img"
      aria-label={
        showPath
          ? "بخشی از مسیر ثبت‌شده در RIPE RIS " + path.join(" ")
          : "شبیه‌سازی BGP و اعتبارسنجی مسیر با RPKI و ASPA"
      }
    >
      <svg ref={ref} viewBox="0 0 580 450" aria-hidden="true">
        <defs>
          <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path
              d="M0 4V0H4 M32 0H36V4 M0 32V36H4 M32 36H36V32"
              fill="none"
              stroke="#a4c9f4"
              opacity=".26"
            />
          </pattern>
        </defs>
        <rect className="surface" width="580" height="450" fill="url(#grid)" />
        <path
          className="outerNodes"
          stroke="#ffac6e"
          strokeLinecap="round"
          strokeWidth="5"
          opacity=".85"
        />
        <g fill="none" stroke="#7ba7da">
          {[152, 185, 216].map((r) => (
            <circle
              key={r}
              cx="286"
              cy="224"
              r={r}
              opacity=".27"
              strokeDasharray={r === 185 ? "3 5" : undefined}
            />
          ))}
          {links(anchors).map((d, i) => (
            <path key={i} className="edges" d={d} opacity={0.12 + i * 0.1} />
          ))}
          {routes.map((route, i) => (
            <path
              key={i}
              className="wire"
              d={trace(anchors, route)}
              stroke="#ff913e"
              visibility={i === active ? "visible" : "hidden"}
              strokeWidth="2"
            />
          ))}
        </g>
        {anchors.map(([x, y], i) => (
          <g
            className={i < mobileCount ? "dot" : "dot desktopDot"}
            key={i}
            transform={`translate(${x} ${y})`}
            fill={i % 3 === 0 ? "#b6d7ff" : "#ff913e"}
          >
            <circle r="8" opacity=".13" />
            <circle r={i % 3 === 0 ? 2.4 : 3} />
          </g>
        ))}
        {routes.map((_, i) => (
          <g className="packet" visibility={i === active ? "visible" : "hidden"} key={i} opacity="0">
            <circle r="11" fill="#ff821f" opacity=".18" />
            <circle r="5" fill="#ff8c30" />
            <circle r="2.4" fill="#fff7ce" />
          </g>
        ))}
        <image href="/logo/network.svg" x="158" y="96" width="256" height="256" />
        {routes[active].map((node, i) => {
          const [dx, dy] = offsets.get(node)!;
          return (
            <g
              className="asLabel"
              key={i}
              transform={`translate(${anchors[node][0] + dx} ${anchors[node][1] + dy})`}
            >
              <text textAnchor="middle" dominantBaseline="central" fill="#ffbe85">
                {path.length ? "AS" + path[i] : ""}
              </text>
            </g>
          );
        })}
      </svg>
      <span className="signal" key={slotIndex} dir="ltr">
        <bdi>{event}</bdi>
      </span>
      <span className="asPath" dir="ltr" title={snapshot.collector + " · " + snapshot.snapshot}>
        <span>RIS · AS_PATH</span>
        <bdi>{path.join(" ")}</bdi>
      </span>
    </div>
  );
}
