export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
};

export type Disposal = {
  id: string;
  userId: string;
  wasteType: 'Plastic' | 'Paper' | 'Organic' | 'Glass' | 'Metal';
  weight: number;
  ecoTokens: number;
  timestamp: string;
};

export type Reward = {
  id: string;
  name: string;
  description: string;
  cost: number;
  image: string;
};

export type WasteData = {
  type: string;
  collected: number;
};

export type Bin = {
  id: string;
  location: string;
  status: 'Empty' | 'Filling' | 'Full' | 'Needs Maintenance';
  fullness: number;
  lastEmptied: string;
};
