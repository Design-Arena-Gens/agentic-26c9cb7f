"use client";

import { useMemo, useState } from "react";

type Segment = {
  title: string;
  duration: string;
  focus: string;
  details: string[];
  tips?: string[];
};

const segments: Segment[] = [
  {
    title: "Dynamic Warm-Up",
    duration: "2 minutes",
    focus: "Prime joints, elevate heart rate",
    details: [
      "30s alternating knee hugs with heel raise",
      "30s arm circles + torso twist",
      "60s alternating reverse lunge with overhead reach (bodyweight)"
    ],
    tips: ["Keep dumbbells nearby to transition straight into the circuit."]
  },
  {
    title: "Strength Circuit A",
    duration: "5 minutes",
    focus: "Posterior chain & push strength",
    details: [
      "Bent-over row x12 per side",
      "Romanian deadlift x15 (both dumbbells)",
      "Tempo push-up x10 (3s lower, explode up) — elevate hands if needed"
    ],
    tips: [
      "Move continuously for 3-4 rounds with as little rest as possible.",
      "If rows feel light, pause for 1s at the top each rep."
    ]
  },
  {
    title: "Strength Circuit B",
    duration: "5 minutes",
    focus: "Lower body + core stability",
    details: [
      "Front rack squat x15",
      "Half-kneeling shoulder press x10 per side",
      "Alternating reverse lunge with curl x12 total"
    ],
    tips: [
      "Aim for 3 rounds. Use a slow eccentric on the presses for added stimulus.",
      "Squeeze glutes at the top of each squat rep."
    ]
  },
  {
    title: "Brutal Finisher",
    duration: "2 minutes",
    focus: "Metabolic stress & aesthetics polish",
    details: [
      "30s hammer curl to press ladder (1 rep each, add a rep each cycle)",
      "30s high plank dumbbell drag (alternate sides)",
      "30s lateral raise pulse (partial reps, elbows soft)",
      "30s hollow-body hold with press-out pulses"
    ],
    tips: ["Fight to keep tension — this is where definition is earned."]
  },
  {
    title: "Cooldown & Reset",
    duration: "1 minute",
    focus: "Breathing & mobility",
    details: [
      "30s deep squat hold with pry",
      "30s cross-body shoulder stretch each arm (use dumbbell for light traction)"
    ],
    tips: ["End with 3 deep nasal breaths to cue recovery."]
  }
];

const consistencyPlaybook = [
  {
    label: "2 days available",
    guidance: [
      "Day 1: Run the full 15-minute session above.",
      "Day 2: Repeat the session but swap the order of Circuits A & B, and add 1 extra round to whichever felt weaker."
    ]
  },
  {
    label: "3 days available",
    guidance: [
      "Day 1: Full session, focusing on strong form.",
      "Day 2: Replace Circuit B with a unilateral focus — split squats x12/side, single-arm rows x12/side, single-leg RDL x10/side.",
      "Day 3: Run Finisher twice with 60s rest, then add light stretching."
    ]
  },
  {
    label: "4+ days available",
    guidance: [
      "Alternate between the main session and the unilateral variation every other day.",
      "On days you feel sore, perform just the warm-up + Finisher for a 6-minute maintenance hit."
    ]
  }
];

export default function Page() {
  const [availableDays, setAvailableDays] = useState(consistencyPlaybook[0].label);

  const selectedGuidance = useMemo(
    () => consistencyPlaybook.find(({ label }) => label === availableDays)?.guidance ?? [],
    [availableDays]
  );

  return (
    <main className="page">
      <header className="hero">
        <h1>15-Min PVC Dumbbell Full Body</h1>
        <p>
          Built for progressive muscle growth, strength, and clean aesthetics using only your 5 kg dumbbells.
          Minimal time, maximum intent.
        </p>
        <div className="badge">Daily dose · 15 minutes</div>
      </header>

      <section className="segments">
        {segments.map((segment) => (
          <article key={segment.title} className="card">
            <header className="card-header">
              <h2>{segment.title}</h2>
              <span>{segment.duration}</span>
            </header>
            <p className="focus">{segment.focus}</p>
            <ul>
              {segment.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            {segment.tips && (
              <footer className="tips">
                {segment.tips.map((tip) => (
                  <p key={tip}>• {tip}</p>
                ))}
              </footer>
            )}
          </article>
        ))}
      </section>

      <section className="consistency">
        <h2>Consistency Playbook</h2>
        <p>Slide the toggle to match your current week. Stay adaptable, stay loaded.</p>
        <div className="toggle-group">
          {consistencyPlaybook.map(({ label }) => (
            <button
              key={label}
              className={label === availableDays ? "toggle active" : "toggle"}
              onClick={() => setAvailableDays(label)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="guidance">
          {selectedGuidance.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <section className="execution">
        <h2>Progression Rules</h2>
        <ol>
          <li>Add reps (up to +3) before increasing tempo or pauses.</li>
          <li>Reduce rest by 10s per week until you can sustain all circuits unbroken.</li>
          <li>When everything feels easy, slow eccentrics to 4 seconds per rep.</li>
        </ol>
      </section>
    </main>
  );
}
