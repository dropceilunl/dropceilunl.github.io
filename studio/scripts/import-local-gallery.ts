/**
 * One-time import of the existing photos (src/assets/gallery) into Sanity.
 * Safe to re-run: documents use fixed IDs and are only created if missing.
 *
 *   cd studio && npm run import-gallery
 */
import { createReadStream } from 'node:fs';
import { resolve } from 'node:path';
import { getCliClient } from 'sanity/cli';
import { localGallery } from '../../src/data/local-gallery';

const client = getCliClient({ apiVersion: '2025-01-01' });
const galleryDir = resolve(process.cwd(), '../src/assets/gallery');

// Oldest first so the featured/newest ordering on the site matches the old order.
for (const entry of [...localGallery].reverse()) {
  const _id = `seed-${entry.file.replace(/\W+/g, '-')}`;
  const existing = await client.getDocument(_id);
  if (existing) {
    console.log(`skip   ${entry.file} (already imported)`);
    continue;
  }
  const asset = await client.assets.upload('image', createReadStream(resolve(galleryDir, entry.file)), {
    filename: entry.file,
  });
  await client.create({
    _id,
    _type: 'galleryPhoto',
    image: { _type: 'image', asset: { _type: 'reference', _ref: asset._id } },
    caption: entry.caption,
    category: entry.category,
    featured: Boolean(entry.featured),
  });
  console.log(`added  ${entry.file}`);
}
console.log('Done.');
