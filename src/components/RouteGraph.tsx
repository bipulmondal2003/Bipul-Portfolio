"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useMemo, useState } from "react";
import { shortestPath, type GraphEdge, type GraphNode } from "@/lib/dijkstra";

type Label = "t" | "b" | "l" | "r";
type StackNode = GraphNode & { label_pos: Label };

/** Nodes are the technologies from Bipul's CV; edges are "used together". */
const nodes: StackNode[] = [
  { id: "idea", label: "Idea", x: 70, y: 270, label_pos: "t" },
  { id: "dsa", label: "DSA", x: 80, y: 120, label_pos: "t" },
  { id: "react", label: "React", x: 210, y: 170, label_pos: "t" },
  { id: "ts", label: "TypeScript", x: 305, y: 70, label_pos: "t" },
  { id: "next", label: "Next.js", x: 365, y: 190, label_pos: "b" },
  { id: "vercel", label: "Vercel", x: 520, y: 120, label_pos: "t" },
  { id: "gemini", label: "Gemini API", x: 500, y: 285, label_pos: "b" },
  { id: "mongo", label: "MongoDB", x: 370, y: 335, label_pos: "b" },
  { id: "node", label: "Node.js", x: 200, y: 345, label_pos: "t" },
  { id: "sock", label: "Socket.IO", x: 265, y: 455, label_pos: "b" },
  { id: "render", label: "Render", x: 470, y: 440, label_pos: "b" },
  { id: "py", label: "Python", x: 90, y: 425, label_pos: "l" },
  { id: "skl", label: "Scikit-learn", x: 170, y: 500, label_pos: "b" },
  { id: "mysql", label: "MySQL", x: 345, y: 505, label_pos: "b" },
];

const edges: GraphEdge[] = [
  ["idea", "dsa"],
  ["idea", "react"],
  ["idea", "node"],
  ["idea", "py"],
  ["dsa", "react"],
  ["react", "ts"],
  ["react", "next"],
  ["ts", "next"],
  ["next", "vercel"],
  ["next", "gemini"],
  ["gemini", "mongo"],
  ["mongo", "vercel"],
  ["node", "mongo"],
  ["node", "sock"],
  ["sock", "render"],
  ["mongo", "render"],
  ["node", "py"],
  ["py", "skl"],
  ["py", "mysql"],
  ["skl", "mysql"],
];

const byId = new Map(nodes.map((n) => [n.id, n]));

const labelOffset: Record<Label, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  t: { dx: 0, dy: -16, anchor: "middle" },
  b: { dx: 0, dy: 27, anchor: "middle" },
  l: { dx: -16, dy: 4, anchor: "end" },
  r: { dx: 16, dy: 4, anchor: "start" },
};

export function RouteGraph() {
  const reduce = useReducedMotionSafe();
  const [source, setSource] = useState("idea");
  const [target, setTarget] = useState("vercel");

  const route = useMemo(() => shortestPath(nodes, edges, source, target), [source, target]);
  const pathIds = route?.path ?? [];
  const pathSet = new Set(pathIds);
  const d = pathIds
    .map((id, i) => `${i === 0 ? "M" : "L"}${byId.get(id)!.x} ${byId.get(id)!.y}`)
    .join(" ");

  const routeEdges = new Set<string>();
  for (let i = 0; i < pathIds.length - 1; i++) {
    routeEdges.add([pathIds[i], pathIds[i + 1]].sort().join("|"));
  }

  const select = (id: string) => {
    if (id === target) return;
    setSource(target);
    setTarget(id);
  };

  const names = pathIds.map((id) => byId.get(id)!.label);

  return (
    <figure className="glass gborder rounded-3xl p-3 sm:p-5">
      <svg
        viewBox="0 0 600 560"
        role="group"
        aria-label="Interactive graph of the technologies Bipul uses. Select a node to find the shortest route to it."
        className="h-auto w-full"
      >
        {/* All connections */}
        {edges.map(([a, b]) => {
          const na = byId.get(a)!;
          const nb = byId.get(b)!;
          const onRoute = routeEdges.has([a, b].sort().join("|"));
          return (
            <line
              key={`${a}-${b}`}
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              className={onRoute ? "stroke-path/25" : "stroke-line"}
              strokeWidth={1.5}
            />
          );
        })}

        {/* The route: redrawn whenever it changes */}
        {d && (
          <>
            <motion.path
              key={d}
              d={d}
              fill="none"
              className="stroke-path"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduce ? 0 : 0.9, ease: [0.6, 0, 0.2, 1] }}
            />
            {!reduce && (
              <circle key={`dot-${d}`} r={5} className="fill-pin">
                <animateMotion dur="2.6s" begin="0.9s" repeatCount="indefinite" path={d} />
              </circle>
            )}
          </>
        )}

        {/* Nodes */}
        {nodes.map((n) => {
          const isSource = n.id === source;
          const isTarget = n.id === target;
          const onRoute = pathSet.has(n.id);
          const off = labelOffset[n.label_pos];
          return (
            <g
              key={n.id}
              role="button"
              tabIndex={0}
              aria-label={`Route to ${n.label}`}
              aria-pressed={isTarget}
              onClick={() => select(n.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  select(n.id);
                }
              }}
              className="group cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-path [&:focus-visible>circle:first-child]:stroke-2"
            >
              <circle cx={n.x} cy={n.y} r={22} fill="transparent" className="stroke-transparent" />
              {isTarget && (
                <circle cx={n.x} cy={n.y} r={15} className="fill-none stroke-pin/50" strokeWidth={1.5} />
              )}
              <circle
                cx={n.x}
                cy={n.y}
                r={isSource || isTarget ? 8 : 6}
                strokeWidth={2}
                className={
                  isSource || isTarget
                    ? "fill-pin stroke-pin"
                    : onRoute
                      ? "fill-path stroke-path"
                      : "fill-surface stroke-muted/60 transition group-hover:stroke-path"
                }
              />
              <text
                x={n.x + off.dx}
                y={n.y + off.dy + (isTarget || isSource ? (off.dy > 0 ? 6 : -5) : 0)}
                textAnchor={off.anchor}
                className={`font-mono text-[12px] transition ${
                  onRoute || isSource || isTarget ? "fill-fg" : "fill-muted group-hover:fill-fg"
                }`}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <figcaption className="px-2 pb-1 pt-2 text-sm text-muted sm:px-3">
        <p aria-live="polite" className="text-fg">
          {route ? (
            <>
              Shortest route: <span className="text-path">{names.join(" → ")}</span>
            </>
          ) : (
            "No route found between those two nodes."
          )}
        </p>
        <p className="mt-1">
          Select any node to route there. Dijkstra&apos;s algorithm runs live in your browser, the
          same kind of graph search I practise in DSA.
        </p>
      </figcaption>
    </figure>
  );
}
