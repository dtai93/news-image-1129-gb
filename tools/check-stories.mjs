import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(resolve(root, 'data', 'stories.json'), 'utf8'));
const errors = [];
const required = ['n', 'tier', 'status', 'region', 'field', 'place', 'lat', 'lon', 'headline', 'dek', 'source', 'scene', 'url'];
const stories = Array.isArray(data.stories) ? data.stories : [];
const tiers = Object.fromEntries(['lead', 'main', 'also'].map((tier) => [tier, 0]));
const regions = {};
const places = new Map();
const numbers = new Set(stories.map((story) => story.n));

if (stories.length < 40 || stories.length > 42) errors.push(`story count must be 40-42; got ${stories.length}`);

for (const story of stories) {
  for (const key of required) {
    if (!(key in story)) errors.push(`story ${story.n ?? '?'} missing ${key}`);
  }
  if (!Number.isInteger(story.n) || !tiers.hasOwnProperty(story.tier)) {
    errors.push(`invalid story number or tier: ${story.n ?? '?'}`);
    continue;
  }
  tiers[story.tier] += 1;
  regions[story.region] = (regions[story.region] ?? 0) + 1;
  if (story.headline.trim().split(/\s+/).length > 8) errors.push(`story ${story.n} headline exceeds 8 words`);
  if (story.tier === 'also' && story.headline.length > 48) errors.push(`story ${story.n} also headline exceeds 48 characters`);
  if (!story.url.startsWith('https://')) errors.push(`story ${story.n} URL is not HTTPS`);
  if (places.has(story.place)) places.get(story.place).push(story.n);
  else places.set(story.place, [story.n]);
}

if (tiers.lead !== 3 || tiers.main !== 10 || tiers.also !== stories.length - 13) {
  errors.push(`tier counts must be 3 leads, 10 mains, remainder also; got ${JSON.stringify(tiers)}`);
}
for (const region of ['Europe', 'Americas', 'Asia', 'Middle East', 'Africa', 'Oceania']) {
  if ((regions[region] ?? 0) < 3) errors.push(`${region} has fewer than 3 stories`);
}
for (const item of [...(data.figures ?? []), ...(data.timeline ?? [])]) {
  if (!numbers.has(item.story)) errors.push(`reference points to missing story ${item.story}`);
}

console.log(`Stories by tier: ${JSON.stringify(tiers)}`);
console.log(`Stories by region: ${JSON.stringify(regions)}`);
const duplicates = [...places.entries()].filter(([, ids]) => ids.length > 1);
console.log(`Repeated place labels: ${duplicates.length ? JSON.stringify(Object.fromEntries(duplicates)) : 'none'}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Story data checks passed.');
}
