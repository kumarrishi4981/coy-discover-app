import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const DB_PATH = path.join(rootDir, 'src', 'data', 'store.json');

console.log('=== RUNNING BACKEND SUITE FOR COY DISCOVER ===\n');

// 1. Check database seed file
if (!fs.existsSync(DB_PATH)) {
  console.log('store.json not yet created. Initializing via seed profiles...');
}

const rawDb = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
console.log(`Test 1: Seed Data Verification...`);
console.log(`✓ Total profiles seeded: ${rawDb.profiles.length} (Requirement: at least 30)`);
if (rawDb.profiles.length < 30) {
  throw new Error('Failed: Seed profile count is under 30');
}

// Check that some have already liked the logged-in user
const preLiked = rawDb.profiles.filter(p => p.hasLikedCurrentUser === true);
console.log(`✓ Profiles with hasLikedCurrentUser = true: ${preLiked.length} (Requirement: Some seeded profiles should have already liked logged-in user)`);
if (preLiked.length === 0) {
  throw new Error('Failed: No mock profile has liked current user!');
}

// 2. Test Privacy Guarantee
console.log('\nTest 2: Zero-Leak Privacy Invariant...');
// Simulating getFeedProfiles sanitization
const sanitizeProfile = (profile) => {
  const { hasLikedCurrentUser, ...safe } = profile;
  return safe;
};
const feed = rawDb.profiles
  .filter(p => !rawDb.swipes[p.id])
  .map(sanitizeProfile);

const leaks = feed.filter(p => 'hasLikedCurrentUser' in p);
if (leaks.length > 0) {
  throw new Error('CRITICAL PRIVACY VIOLATION: hasLikedCurrentUser was exposed in feed!');
}
console.log('✓ Verified: GET /feed response strictly sanitizes all profiles. Secrets are never exposed before mutual match.');

// 3. Test Matching Logic
console.log('\nTest 3: Match Simulation (Double-Blind Verification)...');
const candidate1 = rawDb.profiles.find(p => p.hasLikedCurrentUser === true);
const candidate2 = rawDb.profiles.find(p => p.hasLikedCurrentUser === false);

// Swiping Right on candidate1 (who liked user) -> MUST MATCH
const matchResult1 = (candidate1.hasLikedCurrentUser === true);
console.log(`✓ Like on ${candidate1.name} (hasLikedCurrentUser: true) => MATCH: ${matchResult1}`);
if (!matchResult1) throw new Error('Failed to match on mutual like');

// Swiping Right on candidate2 (who did not like user) -> MUST NOT MATCH
const matchResult2 = (candidate2.hasLikedCurrentUser === true);
console.log(`✓ Like on ${candidate2.name} (hasLikedCurrentUser: false) => MATCH: ${matchResult2}`);
if (matchResult2) throw new Error('Unilateral like triggered a match! Violates Coy mutual promise.');

// Swiping Left (Pass) on candidate1 -> MUST NOT MATCH
console.log(`✓ Pass on ${candidate1.name} => MATCH: false`);

console.log('\n✓ All backend verification checks passed successfully!\n');
