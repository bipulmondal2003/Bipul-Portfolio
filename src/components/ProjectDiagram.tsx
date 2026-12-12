"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useId } from "react";
import type { ProjectId } from "@/data/site";

type Box = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  key?: boolean;
};
type Edge = { d: string; dashed?: boolean; arrow?: boolean };
type Note = { x: number; y: number; text: string; anchor?: "start" | "middle" };
type Spec = { viewBox: string; label: string; boxes: Box[]; edges: Edge[]; notes?: Note[] };

/**
 * Each diagram only shows components and data flow stated in the CV
 * description of that project.
 */
const specs: Record<ProjectId, Spec> = {
  rag: {
    viewBox: "0 14 540 272",
    label:
      "Flow of the document chat app: a file is uploaded, turned into 768-dimension embeddings, searched in MongoDB Atlas with vector and keyword search, the top 30 of 100+ candidates are passed to the Gemini API, and the answer streams back.",
    boxes: [
      { x: 10, y: 30, w: 150, h: 64, title: "Upload", sub: "PDF, DOCX, PPTX" },
      { x: 195, y: 30, w: 150, h: 64, title: "Embeddings", sub: "768 dimensions" },
      { x: 380, y: 30, w: 150, h: 64, title: "MongoDB Atlas", sub: "vector + keyword" },
      { x: 380, y: 206, w: 150, h: 64, title: "Top 30 passages", sub: "of 100+ candidates" },
      { x: 195, y: 206, w: 150, h: 64, title: "Gemini API", sub: "streams the answer" },
      { x: 10, y: 206, w: 150, h: 64, title: "Your answer", sub: "keeps last 6 turns", key: true },
    ],
    edges: [
      { d: "M162 62 L192 62", arrow: true },
      { d: "M347 62 L377 62", arrow: true },
      { d: "M455 96 L455 203", arrow: true },
      { d: "M378 238 L348 238", arrow: true },
      { d: "M193 238 L163 238", arrow: true },
    ],
    notes: [{ x: 10, y: 156, text: "Each user searches only their own documents." }],
  },
  rideshare: {
    viewBox: "0 14 540 296",
    label:
      "Architecture of the ride-sharing system: passengers, drivers and admins call a JWT-secured Express API with 45+ endpoints backed by MongoDB, while Socket.IO sends live seat updates and messages back to users.",
    boxes: [
      { x: 10, y: 30, w: 130, h: 48, title: "Passenger" },
      { x: 10, y: 126, w: 130, h: 48, title: "Driver" },
      { x: 10, y: 222, w: 130, h: 48, title: "Admin" },
      { x: 200, y: 102, w: 140, h: 96, title: "Express API", sub: "45+ JWT endpoints", key: true },
      { x: 400, y: 28, w: 130, h: 60, title: "MongoDB", sub: "via Mongoose" },
      { x: 400, y: 212, w: 130, h: 60, title: "Socket.IO", sub: "seats + messages" },
    ],
    edges: [
      { d: "M142 54 C172 54 172 135 198 135", arrow: true },
      { d: "M142 150 L198 150", arrow: true },
      { d: "M142 246 C172 246 172 165 198 165", arrow: true },
      { d: "M342 135 C372 135 372 58 398 58", arrow: true },
      { d: "M342 165 C372 165 372 242 398 242", arrow: true },
      { d: "M465 274 L465 298 L75 298 L75 273", arrow: true, dashed: true },
    ],
    notes: [{ x: 270, y: 290, text: "live updates back to users", anchor: "middle" }],
  },
  analyzer: {
    viewBox: "0 14 540 232",
    label:
      "Pipeline of the student performance analyzer: 600 student data points are processed with Pandas and NumPy, a Scikit-learn model predicts outcomes at 89% accuracy, and results appear in a Streamlit dashboard. A MySQL database is connected to the processing step.",
    boxes: [
      { x: 10, y: 30, w: 150, h: 64, title: "Student records", sub: "600 data points" },
      { x: 195, y: 30, w: 150, h: 64, title: "Pandas + NumPy", sub: "data processing" },
      { x: 380, y: 30, w: 150, h: 64, title: "Scikit-learn", sub: "89% accuracy" },
      { x: 372, y: 170, w: 166, h: 64, title: "Streamlit", sub: "interactive dashboard", key: true },
      { x: 195, y: 170, w: 150, h: 64, title: "MySQL", sub: "database" },
    ],
    edges: [
      { d: "M162 62 L192 62", arrow: true },
      { d: "M347 62 L377 62", arrow: true },
      { d: "M455 96 L455 167", arrow: true },
      { d: "M270 96 L270 168" },
    ],
  },
};

export function ProjectDiagram({ id }: { id: ProjectId }) {
  const spec = specs[id];
  const reduce = useReducedMotionSafe();
  const markerId = `arrow-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox={spec.viewBox} role="img" aria-label={spec.label} className="h-auto w-full">
      <defs>
        <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" className="fill-path" />
        </marker>
      </defs>

      {spec.edges.map((e, i) => {
        const common = {
          d: e.d,
          fill: "none",
          strokeWidth: 1.75,
          strokeLinecap: "round" as const,
          strokeLinejoin: "round" as const,
          markerEnd: e.arrow ? `url(#${markerId})` : undefined,
        };
        const transition = { duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 0.25 + i * 0.14 };
        return e.dashed ? (
          <motion.path
            key={i}
            {...common}
            className="dash-flow stroke-path/70"
            initial={{ opacity: reduce ? 1 : 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={transition}
          />
        ) : (
          <motion.path
            key={i}
            {...common}
            className="stroke-path"
            initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={transition}
          />
        );
      })}

      {spec.boxes.map((b) => (
        <g key={b.title}>
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={12}
            strokeWidth={b.key ? 1.75 : 1.25}
            className={`fill-surface ${b.key ? "stroke-path" : "stroke-line"}`}
          />
          <text
            x={b.x + 14}
            y={b.sub ? b.y + b.h / 2 - 4 : b.y + b.h / 2 + 5}
            className="fill-fg font-display text-[15px] font-semibold"
          >
            {b.title}
          </text>
          {b.sub && (
            <text x={b.x + 14} y={b.y + b.h / 2 + 15} className="fill-muted text-[12px]">
              {b.sub}
            </text>
          )}
        </g>
      ))}

      {spec.notes?.map((n) => (
        <text
          key={n.text}
          x={n.x}
          y={n.y}
          textAnchor={n.anchor ?? "start"}
          className="fill-muted text-[12px]"
        >
          {n.text}
        </text>
      ))}
    </svg>
  );
}
