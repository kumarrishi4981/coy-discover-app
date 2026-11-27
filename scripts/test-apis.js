const fs = require('fs');
const path = require('path');

// Test lib/db logic directly
const { getFeedProfiles, recordSwipe, getMatches, resetDatabase, sanitizeProfile } = require('../src/lib/db');

console.log('=== RUNNING BACKEND SUITE FOR COY DISCOVER ===\n');

// 1. Reset Database to clean initial state
console.log('Test 1: Resetting database to seed state...');
const resetResult = resetDatabase();
console.log('✓ Reset:', resetResult);

// 2. Fetch Feed
console.log('\nTest 2: GET /feed verification...');
const initialFeed = getFeedProfiles();
console.log(`✓ Feed returned ${initialFeed.length} profiles (Requirement: at least 30).`);
if (initialFeed.length < 30) throw new Error('Failed: Seed profile count is under 30');

// Privacy Check: Ensure NO profile reveals hasLikedCurrentUser
const leaks = initialFeed.filter(p => 'hasLikedCurrentUser' in p);
if (leaks.length > 0) {
  throw new Error('CRITICAL PRIVACY VIOLATION: hasLikedCurrentUser was exposed in feed!');
}
console.log('✓ Zero-Leak Privacy Guarantee Verified: No feed profile exposes private like status.');

// 3. Test Swipe Right on a user who has NOT liked the user
const nonMatchUser = initialFeed.find(p => p.id === 'user_02');
console.log(`\nTest 3: POST /swipe (Right/Like) on ${nonMatchUser.name} (hasLikedCurrentUser: false)...`);
const nonMatchResult = recordSwipe(nonMatchUser.id, 'right');
console.log('✓ Swipe result:', { match: nonMatchResult.match, remaining: nonMatchResult.remainingCount });
if (nonMatchResult.match !== false) throw new Error('Failed: Match occurred when it was not mutual!');

// 4. Test Swipe Right on a user who HAS liked the user
const matchUser = initialFeed.find(p => p.id === 'user_01');
console.log(`\nTest 4: POST /swipe (Right/Like) on ${matchUser.name} (hasLikedCurrentUser: true)...`);
const matchResult = recordSwipe(matchUser.id, 'right');
console.log('✓ Mutual match created:', {
  match: matchResult.match,
  matchedName: matchResult.matchedProfile?.name,
});
if (matchResult.match !== true || !matchResult.matchedProfile) {
  throw new Error('Failed: Expected mutual match to be created!');
}

// 5. Test Swipe Left (Pass) on a user
const passUser = initialFeed.find(p => p.id === 'user_03');
console.log(`\nTest 5: POST /swipe (Left/Pass) on ${passUser.name}...`);
const passResult = recordSwipe(passUser.id, 'left');
console.log('✓ Pass result:', { match: passResult.match });
if (passResult.match !== false) throw new Error('Failed: Pass created a match!');

// 6. Test Feed Persistence: Swiped profiles must NEVER appear again
console.log('\nTest 6: Feed Exclusion & Persistence Verification...');
const newFeed = getFeedProfiles();
console.log(`✓ New feed count: ${newFeed.length} (Expected: ${initialFeed.length - 3})`);
if (newFeed.some(p => [nonMatchUser.id, matchUser.id, passUser.id].includes(p.id))) {
  throw new Error('Failed: Swiped profile reappeared in feed!');
}
console.log('✓ Verified: Swiped profiles never appear again.');

// 7. Test Matches View: GET /matches returns only mutual matches
console.log('\nTest 7: GET /matches verification...');
const matches = getMatches();
console.log(`✓ Matches count: ${matches.length} (Only user_01)`);
if (matches.length !== 1 || matches[0].profile.id !== matchUser.id) {
  throw new Error('Failed: Matches list does not accurately reflect mutual matches!');
}
console.log('✓ Mutual matches list verified.');

// 8. Clean up: reset DB back to fresh state
resetDatabase();
console.log('\n✓ All 7 backend requirement test suites passed successfully!\n');
