export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: 'female' | 'male' | 'non-binary';
  photos: string[];
  bio: string;
  city: string;
  college: string;
  interests: string[];
  distanceKm: number;
  hasLikedCurrentUser?: boolean; // Kept strictly private on server; stripped from feed API
}

export type SwipeDirection = 'left' | 'right';

export interface SwipePayload {
  targetUserId: string;
  direction: SwipeDirection; // 'right' = like, 'left' = pass
}

export interface SwipeResponse {
  success: boolean;
  match: boolean;
  matchedProfile?: Omit<Profile, 'hasLikedCurrentUser'>;
  remainingCount: number;
}

export interface MatchItem {
  id: string;
  profile: Omit<Profile, 'hasLikedCurrentUser'>;
  matchedAt: string;
}

export interface DatabaseState {
  profiles: Profile[];
  swipes: Record<string, SwipeDirection>; // targetUserId -> 'left' | 'right'
  matches: string[]; // targetUserIds
}
