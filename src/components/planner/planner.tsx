"use client";

import { useMemo, useState } from "react";
import { OptionTile } from "@/components/planner/option-tile";
import { Results } from "@/components/planner/results";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { budgetRanges } from "@/data/neighborhoods";
import { matchNeighborhoods } from "@/lib/match";
import type {
  Amenity,
  CommutePriority,
  FamilySize,
  HomeType,
  PlannerAnswers,
} from "@/lib/types";
import { cn } from "@/lib/utils";

const initialAnswers: PlannerAnswers = {
  budget: null,
  familySize: null,
  homeType: null,
  commute: null,
  amenities: [],
  military: null,
  name: "",
  email: "",
};

const steps = [
  "Budget",
  "Household",
  "Home type",
  "Commute",
  "Amenities",
  "Military",
  "Your plan",
] as const;

export function Planner() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<PlannerAnswers>(initialAnswers);
  const [showResults, setShowResults] = useState(false);

  const matches = useMemo(
    () => (showResults ? matchNeighborhoods(answers) : []),
    [answers, showResults],
  );

  const progress = ((step + 1) / steps.length) * 100;

  function canContinue() {
    const current = steps[step];
    switch (current) {
      case "Budget":
        return answers.budget !== null;
      case "Household":
        return answers.familySize !== null;
      case "Home type":
        return answers.homeType !== null;
      case "Commute":
        return answers.commute !== null;
      case "Amenities":
        return true;
      case "Military":
        return answers.military !== null;
      case "Your plan":
        return (
          answers.name.trim().length > 1 &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())
        );
      default: {
        const _exhaustive: never = current;
        return _exhaustive;
      }
    }
  }

  function toggleAmenity(amenity: Amenity) {
    setAnswers((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  }

  function restart() {
    setAnswers(initialAnswers);
    setStep(0);
    setShowResults(false);
    setStarted(true);
  }

  if (showResults) {
    return (
      <Results answers={answers} matches={matches} onRestart={restart} />
    );
  }

  if (!started) {
    return (
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <div className="absolute inset-0 -z-20">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=80)",
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(15,40,34,0.92)_0%,rgba(20,53,44,0.78)_42%,rgba(47,111,122,0.45)_100%)]" />
          <div className="hero-grain absolute inset-0 opacity-35" />
        </div>

        <div className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-4 pb-16 pt-10 sm:px-6 sm:pb-20">
          <div className="hero-rise max-w-xl text-[var(--mist)]">
            <p className="font-[family-name:var(--font-display)] text-4xl leading-none tracking-tight sm:text-5xl md:text-6xl">
              Living in Montgomery
            </p>
            <h1 className="mt-6 max-w-lg text-2xl font-medium leading-snug text-[var(--mist)]/95 sm:text-3xl">
              Find the River Region neighborhood that fits your real life.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--mist)]/80">
              Answer a few questions. Get 2–3 personalized neighborhood matches
              across Montgomery, Prattville, Pike Road, and Wetumpka.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="bg-[var(--gold)] px-8 text-[var(--pine)] hover:bg-[var(--gold)]/90"
                onClick={() => setStarted(true)}
              >
                Start the planner
              </Button>
              <p className="text-sm text-[var(--mist)]/70">
                Free · ~2 minutes · Guided by Britt Dowling
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-[var(--river)]">
              Living in Montgomery
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--pine)] sm:text-4xl">
              {steps[step]}
            </h2>
          </div>
          <p className="text-sm text-[var(--muted-ink)]">
            Step {step + 1} of {steps.length}
          </p>
        </div>
        <Progress value={progress} className="mt-5 h-2" />
      </div>

      <div key={step} className="step-panel space-y-4">
        {step === 0 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              What’s a comfortable purchase range for your next home?
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {budgetRanges.map((range) => (
                <OptionTile
                  key={range.id}
                  title={range.label}
                  selected={answers.budget === range.id}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, budget: range.id }))
                  }
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              Who’s moving with you? This shapes school and space priorities.
            </p>
            <div className="grid gap-3">
              {(
                [
                  {
                    id: "single" as FamilySize,
                    title: "Just me",
                    description: "Simpler footprint, location-forward",
                  },
                  {
                    id: "couple" as FamilySize,
                    title: "Couple",
                    description: "Lifestyle, dining, and weekend ease",
                  },
                  {
                    id: "family" as FamilySize,
                    title: "Family with kids",
                    description: "Schools, parks, and room to grow",
                  },
                ] as const
              ).map((option) => (
                <OptionTile
                  key={option.id}
                  title={option.title}
                  description={option.description}
                  selected={answers.familySize === option.id}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, familySize: option.id }))
                  }
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              What kind of home are you hoping to land in?
            </p>
            <div className="grid gap-3">
              {(
                [
                  {
                    id: "single-family" as HomeType,
                    title: "Single-family",
                    description: "Yard, privacy, classic River Region living",
                  },
                  {
                    id: "townhome" as HomeType,
                    title: "Townhome",
                    description: "Lower maintenance, still neighborhood-connected",
                  },
                  {
                    id: "new-construction" as HomeType,
                    title: "New construction",
                    description: "Modern finishes and builder warranties",
                  },
                ] as const
              ).map((option) => (
                <OptionTile
                  key={option.id}
                  title={option.title}
                  description={option.description}
                  selected={answers.homeType === option.id}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, homeType: option.id }))
                  }
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              Where should your commute feel easiest?
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    id: "downtown" as CommutePriority,
                    title: "Downtown Montgomery",
                    description: "Capitol, hospitals, city offices",
                  },
                  {
                    id: "maxwell" as CommutePriority,
                    title: "Maxwell AFB",
                    description: "West-side base priority",
                  },
                  {
                    id: "gunter" as CommutePriority,
                    title: "Gunter Annex",
                    description: "East / northeast base access",
                  },
                  {
                    id: "hyundai" as CommutePriority,
                    title: "Hyundai Plant",
                    description: "North / Prattville corridor",
                  },
                  {
                    id: "flexible" as CommutePriority,
                    title: "Flexible",
                    description: "Neighborhood lifestyle first",
                  },
                ] as const
              ).map((option) => (
                <OptionTile
                  key={option.id}
                  title={option.title}
                  description={option.description}
                  selected={answers.commute === option.id}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, commute: option.id }))
                  }
                  className={option.id === "flexible" ? "sm:col-span-2" : undefined}
                />
              ))}
            </div>
          </>
        ) : null}

        {step === 4 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              Pick the amenities that matter most. Skip any that don’t.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["parks", "Parks & outdoors"],
                  ["walkability", "Walkability"],
                  ["dining", "Dining & coffee"],
                  ["schools", "Strong schools"],
                  ["shopping", "Shopping convenience"],
                  ["golf", "Golf / club living"],
                ] as const
              ).map(([id, label]) => {
                const checked = answers.amenities.includes(id);
                return (
                  <label
                    key={id}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-4 transition-all",
                      checked
                        ? "border-[var(--pine)] bg-[var(--pine)] text-[var(--mist)]"
                        : "border-[var(--line)] bg-white/70",
                    )}
                  >
                    <Checkbox
                      checked={checked}
                      onCheckedChange={() => toggleAmenity(id)}
                      className={checked ? "border-white data-[state=checked]:bg-[var(--gold)] data-[state=checked]:text-[var(--pine)]" : undefined}
                    />
                    <span className="font-medium">{label}</span>
                  </label>
                );
              })}
            </div>
          </>
        ) : null}

        {step === 5 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              Are you a military or DoD family relocating to the River Region?
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <OptionTile
                title="Yes — military / DoD"
                description="We’ll weigh Maxwell, Gunter, and military-friendly communities"
                selected={answers.military === true}
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, military: true }))
                }
              />
              <OptionTile
                title="No — civilian move"
                description="We’ll focus on lifestyle, schools, and commute without base bias"
                selected={answers.military === false}
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, military: false }))
                }
              />
            </div>
          </>
        ) : null}

        {step === 6 ? (
          <>
            <p className="text-[var(--muted-ink)]">
              Where should we send your personalized neighborhood plan?
            </p>
            <div className="space-y-4 rounded-2xl border border-[var(--line)] bg-white/70 p-5">
              <div className="space-y-2">
                <Label htmlFor="name">First name</Label>
                <Input
                  id="name"
                  value={answers.name}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Alex"
                  autoComplete="given-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={answers.email}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </div>
              <p className="text-xs text-[var(--muted-ink)]">
                Instant on-screen results now. Email follow-up can connect to
                Britt’s CRM later — nothing is stored in this sample build.
              </p>
            </div>
          </>
        ) : null}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={() => {
            if (step === 0) setStarted(false);
            else setStep((s) => s - 1);
          }}
        >
          Back
        </Button>
        <Button
          className="bg-[var(--pine)] px-6 hover:bg-[var(--pine)]/90"
          disabled={!canContinue()}
          onClick={() => {
            if (step === steps.length - 1) {
              setShowResults(true);
              return;
            }
            setStep((s) => s + 1);
          }}
        >
          {step === steps.length - 1 ? "See my neighborhoods" : "Continue"}
        </Button>
      </div>
    </section>
  );
}
