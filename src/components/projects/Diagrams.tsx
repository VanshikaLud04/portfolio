import React from "react";
import type { DiagramKind } from "../../content/data";

type Step = {
  title: string;
  meta?: string;
  detail?: string;
};

type Lane = {
  label: string;
  note: string;
  steps: Step[];
  footer?: string;
};

type Spec = {
  caption: string;
  lanes: Lane[];
};

/**
 * Each diagram describes the real request path of the system it belongs to.
 * Lanes separate latency-sensitive work from background work so the shape of
 * the architecture is readable rather than decorative.
 */
const specs: Record<DiagramKind, Spec> = {
  "cost-guard": {
    caption: "Request path vs. background path — the boundary that keeps budget checks fast.",
    lanes: [
      {
        label: "Request path",
        note: "latency-sensitive",
        steps: [
          { title: "Client request", meta: "FastAPI" },
          { title: "Gateway policy check", detail: "Rate limit per key, provider routing." },
          { title: "Atomic token reservation", meta: "Redis", detail: "Reserve before the provider call." },
          { title: "Provider abstraction", detail: "OpenAI · Anthropic · Groq behind one interface." },
          { title: "Streamed response", meta: "returned to client" },
        ],
      },
      {
        label: "Background path",
        note: "async, Celery workers",
        steps: [
          { title: "Reservation committed", detail: "Final token count written once the call resolves." },
          { title: "Publish accounting job", meta: "RabbitMQ" },
          { title: "Celery worker", detail: "Persists usage without blocking the request thread." },
          { title: "Usage ledger", meta: "PostgreSQL" },
        ],
        footer: "Persistence never sits in front of the model call.",
      },
    ],
  },
  ragbench: {
    caption: "Each configuration is measured, then the Pareto frontier picks the winners.",
    lanes: [
      {
        label: "Search space",
        note: "constraint-aware",
        steps: [
          { title: "Plugin registry", meta: "retrievers · embedders · generators", detail: "Components swapped without touching the core engine." },
          { title: "Random Search", meta: "latency + cost limits", detail: "Explores chunking, retrieval and generation configs." },
          { title: "Async experiment run", meta: "FastAPI", detail: "Each configuration evaluated by the same harness." },
          { title: "LiteLLM cost profiling", detail: "Token cost measured per run." },
        ],
      },
      {
        label: "Selection",
        note: "Pareto frontier",
        steps: [
          { title: "Quality metrics", meta: "precision · recall · relevancy", detail: "Retrieval and generation scored separately." },
          { title: "Latency & cost", detail: "First-class constraints, not afterthoughts." },
          { title: "Pareto frontier", detail: "Pipelines worth shipping, trade-offs made explicit." },
          { title: "Best pipeline", meta: "selected", detail: "100+ configurations searched to get here." },
        ],
        footer: "100+ configurations searched under latency and cost limits.",
      },
    ],
  },
  "focus-lock": {
    caption: "Adaptive sampling keeps inference proportional to what the camera actually sees.",
    lanes: [
      {
        label: "Capture & inference",
        note: "threaded, lock-safe queues",
        steps: [
          { title: "Camera frames", meta: "OpenCV" },
          { title: "Entropy gate", detail: "Frame-difference entropy decides whether to infer." },
          { title: "Object detection", meta: "YOLOv8n" },
          { title: "Head pose", meta: "MediaPipe", detail: "Posture fused with detected objects." },
          { title: "Distraction state", meta: "FSM" },
        ],
      },
      {
        label: "Response & telemetry",
        note: "event-driven",
        steps: [
          { title: "Sustained-distraction timer", detail: "Short glances never trigger a lockout." },
          { title: "macOS lockout", meta: "subprocess" },
          { title: "Event telemetry", meta: "Flask-SocketIO" },
          { title: "Session analytics", detail: "Focus time reconstructed from event stream." },
        ],
        footer: "Idle sampling drops from 5 FPS to ≈0.33 FPS — 93% fewer frames.",
      },
    ],
  },
  numpy: {
    caption: "Every gradient written by hand — no framework between the maths and the result.",
    lanes: [
      {
        label: "Forward pass",
        note: "shape-annotated",
        steps: [
          { title: "Input", meta: "64 features" },
          { title: "Hidden layer", meta: "16 · ReLU" },
          { title: "Output layer", meta: "10 · softmax" },
        ],
      },
      {
        label: "Learning loop",
        note: "NumPy only",
        steps: [
          { title: "Cross-entropy loss", detail: "Computed explicitly from predicted and target distributions." },
          { title: "Backpropagation", detail: "Chain rule written out as matrix operations." },
          { title: "SGD update" },
          { title: "1,000 epochs", meta: "loss 2.30 → 0.18", detail: "93.61% test accuracy, 80/20 split." },
        ],
      },
    ],
  },
};

const LaneColumn: React.FC<{ lane: Lane; accent: boolean }> = ({ lane, accent }) => (
  <div className="relative">
    <div className="flex items-baseline justify-between gap-3 border-b border-crema/15 pb-2">
      <span className={`eyebrow ${accent ? "text-ember" : "text-crema/70"}`}>{lane.label}</span>
      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-crema/70">{lane.note}</span>
    </div>

    <ol className="mt-4">
      {lane.steps.map((step, index) => {
        const last = index === lane.steps.length - 1;
        return (
          <li key={step.title} className={`relative pl-6 ${last ? "" : "pb-4"}`}>
            {!last && (
              <span
                aria-hidden="true"
                className="absolute left-[3.5px] top-[15px] h-[calc(100%-12px)] w-px bg-crema/20"
              >
                <span className="animate-flow-y absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-caramel" />
              </span>
            )}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[5px] h-[8px] w-[8px] rounded-full border ${
                last ? "border-caramel bg-caramel" : "border-crema/45 bg-roast"
              }`}
            />
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="text-[13px] leading-tight text-crema sm:text-[13.5px]">{step.title}</span>
              {step.meta && (
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-ember">
                  {step.meta}
                </span>
              )}
            </div>
            {step.detail && (
              <p className="mt-1 max-w-[34ch] text-[11.5px] leading-snug text-crema/70">{step.detail}</p>
            )}
          </li>
        );
      })}
    </ol>

    {lane.footer && (
      <p className="mt-3 border-l border-caramel/40 pl-3 font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.14em] text-crema/70">
        {lane.footer}
      </p>
    )}
  </div>
);

const Diagram: React.FC<{ kind: DiagramKind }> = ({ kind }) => {
  const spec = specs[kind];

  return (
    <figure>
      <div className="surface-roast relative overflow-hidden border border-crema/15 p-4 text-crema sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-crema/10"
        />
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="eyebrow text-crema/70">System flow</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-crema/70">
            {spec.lanes.length} paths
          </span>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
          {spec.lanes.map((lane, index) => (
            <LaneColumn key={lane.label} lane={lane} accent={index === 0} />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-crema/70">
        {spec.caption}
      </figcaption>
    </figure>
  );
};

export default Diagram;
