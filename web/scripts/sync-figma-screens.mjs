#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(webRoot, "components", "figma", "screens");
fs.mkdirSync(outDir, { recursive: true });

const agentRoot =
  "/Users/viprabindal/.cursor/projects/Users-viprabindal-experiment/agent-tools";

/** @typedef {{ src: string; outFile: string; figmaFn: string; exportAs: string; hideNodeIds: string[] }} Job */

/** @type {Job[]} */
const jobs = [
  {
    src: path.join(agentRoot, "abf5eaae-0fa0-464d-af7d-c9721a2edf93.txt"),
    outFile: "AmbiHomeFigma.tsx",
    figmaFn: "LandingPage",
    exportAs: "AmbiHomeFigma",
    hideNodeIds: ["3040:21316"],
  },
  {
    src: path.join(agentRoot, "7cb2e108-f818-4a36-9628-de21db1fb373.txt"),
    outFile: "AmbiSearchFigma.tsx",
    figmaFn: "LandingPageSearching",
    exportAs: "AmbiSearchFigma",
    hideNodeIds: ["2967:29551"],
  },
  {
    src: path.join(agentRoot, "934ad684-6774-4ad1-8346-3e68ea6f9cc5.txt"),
    outFile: "AmbiCafeFigma.tsx",
    figmaFn: "EncantoCafeInsidePage",
    exportAs: "AmbiCafeFigma",
    hideNodeIds: [],
  },
  {
    src: path.join(agentRoot, "ae0755bc-e811-4d50-b747-f29a218915b0.txt"),
    outFile: "AmbiProfileFigma.tsx",
    figmaFn: "ProfileActivity",
    exportAs: "AmbiProfileFigma",
    hideNodeIds: [],
  },
];

function dedupeConstLines(raw) {
  const seen = new Set();
  const lines = [];
  for (const line of raw.split("\n")) {
    const m = line.match(/^const (\w+) = "/);
    if (m) {
      if (seen.has(m[1])) continue;
      seen.add(m[1]);
    }
    lines.push(line);
  }
  return lines.join("\n");
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hideNodesMarkup(s, ids) {
  let out = s;
  for (const id of ids) {
    const re = new RegExp(
      `(<div)( className=(?=[^>]*data-node-id="${escapeRe(id)}"))`,
      "g"
    );
    out = out.replace(re, `$1 hidden$2`);
  }
  return out;
}

function process(raw, figmaFn, hideNodeIds) {
  const lines = raw.split("\n");
  let ce = 0;
  while (ce < lines.length && /^const\s+\w+\s+=/.test(lines[ce])) ce++;
  const prefix = dedupeConstLines(lines.slice(0, ce).join("\n"));
  const tail = lines.slice(ce).join("\n");
  let s = prefix ? `${prefix}\n${tail}` : tail;

  s = s.replaceAll("http://localhost:3845/assets/", "/assets/");
  s = s.replace(/React\.CSSProperties/g, "CSSProperties");
  const defRe = new RegExp(`export default function ${figmaFn}\\b`, "g");
  s = s.replace(defRe, `export function ${figmaFn}`);
  s = hideNodesMarkup(s, hideNodeIds);
  return s;
}

for (const job of jobs) {
  const raw = fs.readFileSync(job.src, "utf8");
  let body = process(raw, job.figmaFn, job.hideNodeIds);
  const fnRe = new RegExp(`export function ${job.figmaFn}\\s*\\(`, "g");
  body = body.replace(fnRe, `export function ${job.exportAs}(`);

  fs.writeFileSync(
    path.join(outDir, job.outFile),
    `'use client';\n\nimport type { CSSProperties } from "react";\n\n${body}`,
    "utf8"
  );
}

console.log("Wrote Figma screens to", outDir);
