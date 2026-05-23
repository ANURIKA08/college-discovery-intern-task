export interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  tags: string[];
}

export interface FilterState {
  searchQuery: string;
  maxFees: number | null;
  minRating: number | null;
}