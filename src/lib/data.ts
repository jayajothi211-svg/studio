import type { User, Disposal, Reward, WasteData, Bin } from './types';

export const MOCK_USER: User = {
  id: 'user-1',
  name: 'Alex Green',
  email: 'alex.green@example.com',
  avatar: 'https://picsum.photos/seed/101/100/100',
  points: 1250,
};

export const MOCK_DISPOSALS: Disposal[] = [
  { id: 'disp-1', userId: 'user-1', wasteType: 'Plastic', weight: 1.2, ecoTokens: 12, timestamp: '2024-05-20T10:00:00Z' },
  { id: 'disp-2', userId: 'user-1', wasteType: 'Paper', weight: 0.8, ecoTokens: 6, timestamp: '2024-05-19T15:30:00Z' },
  { id: 'disp-3', userId: 'user-1', wasteType: 'Organic', weight: 2.5, ecoTokens: 10, timestamp: '2024-05-18T09:00:00Z' },
  { id: 'disp-4', userId: 'user-1', wasteType: 'Glass', weight: 0.5, ecoTokens: 5, timestamp: '2024-05-17T12:45:00Z' },
  { id: 'disp-5', userId: 'user-1', wasteType: 'Metal', weight: 0.3, ecoTokens: 9, timestamp: '2024-05-16T18:00:00Z' },
];

export const MOCK_REWARDS: Reward[] = [
  { id: 'reward-1', name: 'Mobile Recharge', description: 'Get a $5 mobile recharge coupon.', cost: 500, image: 'https://picsum.photos/seed/201/400/300' },
  { id: 'reward-2', name: 'Free Coffee', description: 'Enjoy a free coffee at local cafes.', cost: 350, image: 'https://picsum.photos/seed/202/400/300' },
  { id: 'reward-3', name: 'Grocery Discount', description: '10% off on your next grocery bill.', cost: 1000, image: 'https://picsum.photos/seed/203/400/300' },
  { id: 'reward-4', name: 'Movie Ticket', description: 'One free movie ticket for any show.', cost: 800, image: 'https://picsum.photos/seed/204/400/300' },
];

export const MOCK_MUNICIPALITY_STATS = {
  totalWaste: 12500, // in kg
  activeUsers: 1523,
  recyclingRate: 68, // in percent
  binsFull: 12,
};

export const MOCK_WASTE_DISTRIBUTION: WasteData[] = [
  { type: 'Organic', collected: 4500 },
  { type: 'Paper', collected: 3000 },
  { type: 'Plastic', collected: 2500 },
  { type: 'Glass', collected: 1500 },
  { type: 'Metal', collected: 1000 },
];

export const MOCK_RECYCLING_TREND = [
  { month: 'Jan', total: 850, recyclable: 500 },
  { month: 'Feb', total: 920, recyclable: 580 },
  { month: 'Mar', total: 1100, recyclable: 750 },
  { month: 'Apr', total: 1050, recyclable: 710 },
  { month: 'May', total: 1200, recyclable: 820 },
  { month: 'Jun', total: 1350, recyclable: 950 },
];

export const MOCK_USER_LEADERBOARD: Omit<User, 'email' | 'avatar'>[] = [
    { id: 'user-2', name: 'Jane Doe', points: 2340 },
    { id: 'user-1', name: 'Alex Green', points: 1250 },
    { id: 'user-3', name: 'Sam Wilson', points: 1190 },
    { id: 'user-4', name: 'Emily White', points: 980 },
    { id: 'user-5', name: 'Chris Taylor', points: 850 },
];

export const MOCK_BINS: Bin[] = [
    { id: 'bin-001', location: 'City Park', status: 'Full', fullness: 95, lastEmptied: '2024-05-20T08:00:00Z' },
    { id: 'bin-002', location: 'Main Street Plaza', status: 'Filling', fullness: 70, lastEmptied: '2024-05-19T10:00:00Z' },
    { id: 'bin-003', location: 'Riverside Walk', status: 'Needs Maintenance', fullness: 40, lastEmptied: '2024-05-18T12:00:00Z' },
    { id: 'bin-004', location: 'Library Square', status: 'Empty', fullness: 10, lastEmptied: '2024-05-21T09:00:00Z' },
    { id: 'bin-005', location: 'University Campus', status: 'Filling', fullness: 85, lastEmptied: '2024-05-20T14:00:00Z' },
];
