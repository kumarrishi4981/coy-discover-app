import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');
const DB_PATH = path.join(rootDir, 'src', 'data', 'store.json');

// Read SEED_PROFILES from source file directly
const seedFilePath = path.join(rootDir, 'src', 'data', 'seedProfiles.ts');
const content = fs.readFileSync(seedFilePath, 'utf-8');

// Parse the SEED_PROFILES array using regex or clean evaluation
const jsonMatch = content.match(/export const SEED_PROFILES: Profile\[\] = (\[[\s\S]*?\]);/);

if (!jsonMatch) {
  console.error('Could not parse SEED_PROFILES');
  process.exit(1);
}

// Convert object notation to valid JSON
const jsonString = jsonMatch[1]
  .replace(/'/g, '"')
  .replace(/(\w+):/g, '"$1":')
  .replace(/,(\s*[\]}])/g, '$1');

let profiles;
try {
  profiles = JSON.parse(jsonString);
} catch (e) {
  // If quick parse fails, use Function evaluation
  const cleaned = jsonMatch[1].replace(/import.*?;/g, '');
  profiles = new Function(`return ${cleaned}`)();
}

const initialState = {
  profiles,
  swipes: {},
  matches: [],
};

fs.writeFileSync(DB_PATH, JSON.stringify(initialState, null, 2), 'utf-8');
console.log(`Successfully initialized store.json with ${profiles.length} profiles!`);
