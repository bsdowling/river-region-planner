export type City = "Montgomery" | "Prattville" | "Pike Road" | "Wetumpka";

export type FamilySize = "single" | "couple" | "family";

export type HomeType = "single-family" | "townhome" | "new-construction";

export type Amenity =
  | "parks"
  | "walkability"
  | "dining"
  | "schools"
  | "shopping"
  | "golf";

export type BudgetRange =
  | "under-250"
  | "250-350"
  | "350-450"
  | "450-600"
  | "600-plus";

export type CommutePriority =
  | "downtown"
  | "maxwell"
  | "gunter"
  | "hyundai"
  | "flexible";

export type PlannerAnswers = {
  budget: BudgetRange | null;
  familySize: FamilySize | null;
  homeType: HomeType | null;
  commute: CommutePriority | null;
  amenities: Amenity[];
  military: boolean | null;
  name: string;
  email: string;
};

export type Neighborhood = {
  id: string;
  name: string;
  city: City;
  tagline: string;
  idealFor: string[];
  medianPrice: number;
  priceLow: number;
  priceHigh: number;
  homeTypes: HomeType[];
  avgSqFt: number;
  ageProfile: string;
  hoa: {
    hasHoa: boolean;
    monthlyFee: string;
    covers: string;
  };
  schools: {
    elementary: string;
    middle: string;
    high: string;
    overallRating: number;
    note: string;
  };
  amenities: Amenity[];
  parks: string[];
  localSpots: string[];
  commuteMinutes: {
    downtown: number;
    maxwell: number;
    gunter: number;
    hyundai: number;
  };
  militaryFriendly: boolean;
  vibe: string;
  communityPerks: string[];
  marketNote: string;
  listingSearchUrl: string;
  mapUrl: string;
  tags: string[];
};

export type MatchResult = {
  neighborhood: Neighborhood;
  score: number;
  matchReasons: string[];
};
