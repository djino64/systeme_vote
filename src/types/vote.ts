export interface Vote {
  id: number;

  user: number;       // FK → User ID
  candidate: number;  // FK → Candidate ID
  election: number;   // FK → Election ID

  created_at: string;
}