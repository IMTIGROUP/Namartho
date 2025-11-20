
export interface FamousPerson {
  name: string;
  description: string;
}

export interface NameDetails {
  banglaSpelling: string;
  meaning: string;
  origin: string;
  history: string;
  famousPeople: FamousPerson[];
  personalityTraits: string[];
  rashi: string;
  rashifol: string;
}

export interface GeminiError {
  message: string;
}
