"use client";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { formatPrice } from "@/lib/match";
import type { MatchResult, PlannerAnswers } from "@/lib/types";
import { cn } from "@/lib/utils";

type ResultsProps = {
  answers: PlannerAnswers;
  matches: MatchResult[];
  onRestart: () => void;
};

export function Results({ answers, matches, onRestart }: ResultsProps) {
  const firstName = answers.name.trim().split(/\s+/)[0] || "there";

  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:px-6">
      <div className="results-reveal mb-10 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--river)]">
          Your River Region shortlist
        </p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-[1.1] text-[var(--pine)] sm:text-5xl">
          {firstName}, here are {matches.length} neighborhoods that fit.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--muted-ink)] sm:text-lg">
          Built from your budget, household, home style, commute, and amenity
          priorities — with local highlights so you can tour with a plan, not a
          guess.
        </p>
        <p className="mt-3 text-xs text-[var(--muted-ink)]">
          Sample market data for planning — ask Britt for live MLS numbers before
          you write an offer.
        </p>
      </div>

      <div className="space-y-6">
        {matches.map((match, index) => {
          const n = match.neighborhood;
          return (
            <article
              key={n.id}
              className="results-reveal overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white/80 shadow-[0_24px_60px_-36px_rgba(20,53,44,0.45)] backdrop-blur-sm"
              style={{ animationDelay: `${120 + index * 90}ms` }}
            >
              <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-[var(--pine)] text-[var(--mist)] hover:bg-[var(--pine)]">
                      #{index + 1} match
                    </Badge>
                    <Badge variant="outline">{n.city}</Badge>
                    {n.militaryFriendly ? (
                      <Badge variant="secondary">Military-friendly</Badge>
                    ) : null}
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-3xl text-[var(--pine)]">
                    {n.name}
                  </h3>
                  <p className="mt-2 text-[var(--muted-ink)]">{n.tagline}</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    <Stat
                      label="Median price"
                      value={formatPrice(n.medianPrice)}
                    />
                    <Stat
                      label="Typical range"
                      value={`${formatPrice(n.priceLow)} – ${formatPrice(n.priceHigh)}`}
                    />
                    <Stat
                      label="School pulse"
                      value={`${n.schools.overallRating}/10`}
                    />
                  </div>

                  <ul className="mt-6 space-y-2">
                    {match.matchReasons.map((reason) => (
                      <li
                        key={reason}
                        className="flex gap-2 text-sm leading-relaxed text-[var(--ink)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--line)] bg-[var(--wash)] p-6 sm:p-8 lg:border-l lg:border-t-0">
                  <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--river)]">
                    Local highlights
                  </h4>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--ink)]">
                    <p>
                      <span className="font-medium">Vibe:</span> {n.vibe}
                    </p>
                    <p>
                      <span className="font-medium">Check out:</span>{" "}
                      {n.localSpots.join(" · ")}
                    </p>
                    <p>
                      <span className="font-medium">Parks:</span>{" "}
                      {n.parks.join(" · ")}
                    </p>
                    <p>
                      <span className="font-medium">Community perks:</span>{" "}
                      {n.communityPerks.join(" · ")}
                    </p>
                    <p>
                      <span className="font-medium">HOA:</span>{" "}
                      {n.hoa.hasHoa
                        ? `${n.hoa.monthlyFee} — ${n.hoa.covers}`
                        : "Typically no HOA"}
                    </p>
                    <p className="text-[var(--muted-ink)]">{n.marketNote}</p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={n.listingSearchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "bg-[var(--pine)] hover:bg-[var(--pine)]/90",
                      )}
                    >
                      Browse area listings
                    </a>
                    <a
                      href={n.mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="results-reveal mt-10 rounded-[1.75rem] border border-[var(--pine)]/15 bg-[var(--pine)] px-6 py-8 text-[var(--mist)] sm:px-10">
        <h3 className="font-[family-name:var(--font-display)] text-3xl">
          Ready to tour these for real?
        </h3>
        <p className="mt-3 max-w-2xl text-[var(--mist)]/85">
          Britt Dowling can pull live inventory, confirm school zones, and build
          a same-day tour plan across Montgomery, Prattville, Pike Road, and
          Wetumpka.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href="https://www.livinginmontgomeryal.com/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-[var(--gold)] text-[var(--pine)] hover:bg-[var(--gold)]/90",
            )}
          >
            Book a relocation consult
          </a>
          <a
            href="tel:3345303576"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-[var(--mist)]/30 bg-transparent text-[var(--mist)] hover:bg-white/10",
            )}
          >
            Call (334) 530-3576
          </a>
          <Button
            size="lg"
            variant="ghost"
            className="text-[var(--mist)] hover:bg-white/10 hover:text-[var(--mist)]"
            onClick={onRestart}
          >
            Retake the planner
          </Button>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--wash)] px-4 py-3">
      <div className="text-xs uppercase tracking-[0.12em] text-[var(--muted-ink)]">
        {label}
      </div>
      <div className="mt-1 font-[family-name:var(--font-display)] text-xl text-[var(--pine)]">
        {value}
      </div>
    </div>
  );
}
