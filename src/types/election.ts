export interface Election {
  id: number;
  title: string;

  is_active: boolean;

  start_date?: string;
  end_date?: string;
}

export interface Candidate {
  id: number;
  name: string;

  photo?: string;

  election: number; // FK → Election ID
}