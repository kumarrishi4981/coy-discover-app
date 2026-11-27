import fs from 'fs';
import path from 'path';
import { DatabaseState, Profile, SwipeDirection, SwipeResponse, MatchItem } from '../types';
import { SEED_PROFILES } from '../data/seedProfiles';

const DB_PATH = path.join(process.cwd(), 'src', 'data', 'store.json');

function ensureDbFile(): DatabaseState {
  try {
    if (!fs.existsSync(DB_PATH)) {
      const dir = path.dirname(DB_PATH);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const initialState: DatabaseState = {
        profiles: SEED_PROFILES,
        swipes: {},
        matches: [],
      };
      fs.writeFileSync(DB_PATH, JSON.stringify(initialState, null, 2), 'utf-8');
      return initialState;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw) as DatabaseState;
  } catch (error) {
    console.error('Error reading/initializing DB:', error);
    return {
      profiles: SEED_PROFILES,
      swipes: {},
      matches: [],
    };
  }
}

function writeDbFile(state: DatabaseState): void {
  try {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(state, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing DB file:', error);
  }
}

/**
 * Strips confidential/server-only properties from profile
 * Core promise of Coy: Never reveal who has liked the user unless it is mutual!
 */
export function sanitizeProfile(profile: Profile): Omit<Profile, 'hasLikedCurrentUser'> {
  const { hasLikedCurrentUser, ...safeProfile } = profile;
  return safeProfile;
}

export function getFeedProfiles(): Omit<Profile, 'hasLikedCurrentUser'>[] {
  const db = ensureDbFile();
  const unswiped = db.profiles.filter((p) => !db.swipes[p.id]);
  return unswiped.map(sanitizeProfile);
}

export function recordSwipe(targetUserId: string, direction: SwipeDirection): SwipeResponse {
  const db = ensureDbFile();
  const target = db.profiles.find((p) => p.id === targetUserId);

  if (!target) {
    const remaining = db.profiles.filter((p) => !db.swipes[p.id]).length;
    return { success: false, match: false, remainingCount: remaining };
  }

  // Record user's swipe
  db.swipes[targetUserId] = direction;

  let isMatch = false;
  // Match happens ONLY when both users have liked each other:
  // direction is 'right' (current user liked) AND target user hasLikedCurrentUser is true.
  if (direction === 'right' && target.hasLikedCurrentUser) {
    isMatch = true;
    if (!db.matches.includes(targetUserId)) {
      db.matches.push(targetUserId);
    }
  }

  writeDbFile(db);

  const remaining = db.profiles.filter((p) => !db.swipes[p.id]).length;

  return {
    success: true,
    match: isMatch,
    matchedProfile: isMatch ? sanitizeProfile(target) : undefined,
    remainingCount: remaining,
  };
}

export function getMatches(): MatchItem[] {
  const db = ensureDbFile();
  const matchedProfiles: MatchItem[] = [];

  for (const matchId of db.matches) {
    const profile = db.profiles.find((p) => p.id === matchId);
    if (profile) {
      matchedProfiles.push({
        id: profile.id,
        profile: sanitizeProfile(profile),
        matchedAt: new Date().toISOString(),
      });
    }
  }

  return matchedProfiles;
}

export function resetDatabase(): { message: string; profileCount: number } {
  const freshState: DatabaseState = {
    profiles: SEED_PROFILES,
    swipes: {},
    matches: [],
  };
  writeDbFile(freshState);
  return { message: 'Database reset successfully', profileCount: freshState.profiles.length };
}
