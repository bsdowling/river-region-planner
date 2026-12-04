import { budgetRanges, neighborhoods } from "@/data/neighborhoods";
import type {
  MatchResult,
  Neighborhood,
  PlannerAnswers,
} from "@/lib/types";

function budgetFit(neighborhood: Neighborhood, budgetId: PlannerAnswers["budget"]) {
  if (!budgetId) return { score: 0, reason: null as string | null };
  const range = budgetRanges.find((b) => b.id === budgetId);
  if (!range) return { score: 0, reason: null };

  const median = neighborhood.medianPrice;
  if (median >= range.min && median <= range.max) {
    return {
      score: 30,
      reason: `Median around $${(median / 1000).toFixed(0)}K lands in your ${range.label} budget`,
    };
  }

  // Soft match if price range overlaps budget window
  const overlaps =
    neighborhood.priceLow <= range.max && neighborhood.priceHigh >= range.min;
  if (overlaps) {
    return {
      score: 16,
      reason: `Homes often list between $${(neighborhood.priceLow / 1000).toFixed(0)}K–$${(neighborhood.priceHigh / 1000).toFixed(0)}K`,
    };
  }

  // Mild penalty but still allow discovery nearby
  const distance =
    median < range.min ? range.min - median : median - range.max;
  if (distance <= 75000) {
    return {
      score: 6,
      reason: `Slightly outside your band, but still worth a look for the lifestyle fit`,
    };
  }

  return { score: -8, reason: null };
}

function familyFit(neighborhood: Neighborhood, family: PlannerAnswers["familySize"]) {
  if (!family) return { score: 0, reason: null as string | null };

  if (family === "family") {
    const schoolBoost = neighborhood.schools.overallRating >= 7.5 ? 18 : neighborhood.schools.overallRating >= 6.5 ? 12 : 4;
    const familyTag = neighborhood.tags.includes("family-friendly") || neighborhood.idealFor.some((i) => i.toLowerCase().includes("famil"));
    return {
      score: schoolBoost + (familyTag ? 8 : 0),
      reason:
        neighborhood.schools.overallRating >= 7.5
          ? `Strong school story (${neighborhood.schools.overallRating}/10) for kids`
          : `Workable school options with a family-friendly community feel`,
    };
  }

  if (family === "couple") {
    const coupleFriendly =
      neighborhood.amenities.includes("dining") ||
      neighborhood.amenities.includes("walkability") ||
      neighborhood.tags.includes("golf");
    return {
      score: coupleFriendly ? 14 : 8,
      reason: coupleFriendly
        ? `Good lifestyle mix for couples — dining, amenities, or easy weekends`
        : `Solid everyday living without needing a big-family footprint`,
    };
  }

  // single
  const singleFriendly =
    neighborhood.amenities.includes("walkability") ||
    neighborhood.amenities.includes("dining") ||
    neighborhood.medianPrice < 320000;
  return {
    score: singleFriendly ? 14 : 7,
    reason: singleFriendly
      ? `Fits a simpler footprint — location, value, or walkable energy`
      : `Still viable, especially if commute or quiet streets matter most`,
  };
}

function homeTypeFit(neighborhood: Neighborhood, homeType: PlannerAnswers["homeType"]) {
  if (!homeType) return { score: 0, reason: null as string | null };
  if (neighborhood.homeTypes.includes(homeType)) {
    const labels = {
      "single-family": "single-family homes",
      townhome: "townhome options",
      "new-construction": "new construction",
    } as const;
    return {
      score: 16,
      reason: `Inventory includes ${labels[homeType]}`,
    };
  }
  return { score: -6, reason: null };
}

function commuteFit(neighborhood: Neighborhood, commute: PlannerAnswers["commute"]) {
  if (!commute || commute === "flexible") {
    return { score: 4, reason: null as string | null };
  }

  const minutes = neighborhood.commuteMinutes[commute];
  if (minutes <= 15) {
    return {
      score: 18,
      reason: `About ${minutes} minutes to your priority destination`,
    };
  }
  if (minutes <= 25) {
    return {
      score: 12,
      reason: `Roughly ${minutes}-minute commute to your priority destination`,
    };
  }
  if (minutes <= 35) {
    return {
      score: 5,
      reason: `Around ${minutes} minutes — doable if the neighborhood lifestyle wins`,
    };
  }
  return { score: -4, reason: null };
}

function amenityFit(neighborhood: Neighborhood, amenities: PlannerAnswers["amenities"]) {
  if (!amenities.length) return { score: 0, reasons: [] as string[] };

  const hits = amenities.filter((a) => neighborhood.amenities.includes(a));
  const score = hits.length * 6;
  const reasons =
    hits.length > 0
      ? [`Matches your must-haves: ${hits.join(", ")}`]
      : ([] as string[]);
  return { score, reasons };
}

function militaryFit(neighborhood: Neighborhood, military: PlannerAnswers["military"]) {
  if (military === null) return { score: 0, reason: null as string | null };
  if (military && neighborhood.militaryFriendly) {
    const baseMinutes = Math.min(
      neighborhood.commuteMinutes.maxwell,
      neighborhood.commuteMinutes.gunter,
    );
    return {
      score: 14,
      reason: `Military-friendly community with about ${baseMinutes} minutes to the nearer base`,
    };
  }
  if (!military) {
    return { score: 2, reason: null };
  }
  return { score: 0, reason: null };
}

export function matchNeighborhoods(answers: PlannerAnswers): MatchResult[] {
  const scored = neighborhoods.map((neighborhood) => {
    const reasons: string[] = [];
    let score = 0;

    const budget = budgetFit(neighborhood, answers.budget);
    score += budget.score;
    if (budget.reason) reasons.push(budget.reason);

    const family = familyFit(neighborhood, answers.familySize);
    score += family.score;
    if (family.reason) reasons.push(family.reason);

    const home = homeTypeFit(neighborhood, answers.homeType);
    score += home.score;
    if (home.reason) reasons.push(home.reason);

    const commute = commuteFit(neighborhood, answers.commute);
    score += commute.score;
    if (commute.reason) reasons.push(commute.reason);

    const amenities = amenityFit(neighborhood, answers.amenities);
    score += amenities.score;
    reasons.push(...amenities.reasons);

    const military = militaryFit(neighborhood, answers.military);
    score += military.score;
    if (military.reason) reasons.push(military.reason);

    // Light city diversity bonus handled later; keep raw score here
    return { neighborhood, score, matchReasons: reasons.slice(0, 4) };
  });

  scored.sort((a, b) => b.score - a.score);

  // Prefer a geographically diverse top 3 when scores are close
  const selected: MatchResult[] = [];
  for (const result of scored) {
    if (selected.length >= 3) break;
    const cityAlreadyUsed = selected.some(
      (s) => s.neighborhood.city === result.neighborhood.city,
    );
    if (!cityAlreadyUsed || selected.length === 0 || result.score >= (selected[0]?.score ?? 0) - 8) {
      // Allow same city if it's a clear top fit; otherwise diversify
      if (
        cityAlreadyUsed &&
        selected.length >= 1 &&
        result.score < (selected[selected.length - 1]?.score ?? 0) + 5
      ) {
        const diverseAlternative = scored.find(
          (c) =>
            !selected.some((s) => s.neighborhood.id === c.neighborhood.id) &&
            !selected.some((s) => s.neighborhood.city === c.neighborhood.city) &&
            c.score >= result.score - 12,
        );
        if (diverseAlternative && !selected.includes(diverseAlternative)) {
          selected.push(diverseAlternative);
          continue;
        }
      }
      if (!selected.some((s) => s.neighborhood.id === result.neighborhood.id)) {
        selected.push(result);
      }
    }
  }

  // Fallback fill
  for (const result of scored) {
    if (selected.length >= 3) break;
    if (!selected.some((s) => s.neighborhood.id === result.neighborhood.id)) {
      selected.push(result);
    }
  }

  return selected.slice(0, 3);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
