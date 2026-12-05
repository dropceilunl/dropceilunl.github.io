import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { localGallery, type GalleryCategory } from '../data/local-gallery';

export interface GalleryItem {
  id: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  featured: boolean;
  width: number;
  height: number;
  /** Grid thumbnail. */
  thumb: { src: string; srcset: string };
  /** Large version for the lightbox. */
  full: string;
}

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) ?? 'production';

export const sanityEnabled = Boolean(projectId);

const THUMB_WIDTHS = [400, 800];
const FULL_WIDTH = 1600;

let cache: Promise<GalleryItem[]> | undefined;

/** All gallery photos, newest/featured first. Fetched once per build. */
export function getGallery(): Promise<GalleryItem[]> {
  cache ??= sanityEnabled ? fromSanity() : fromLocal();
  return cache;
}

export async function getFeatured(limit = 6): Promise<GalleryItem[]> {
  const all = await getGallery();
  const featured = all.filter((i) => i.featured);
  return (featured.length >= limit ? featured : [...featured, ...all.filter((i) => !i.featured)]).slice(0, limit);
}

// ---------------------------------------------------------------- Sanity

interface SanityPhoto {
  _id: string;
  caption?: string;
  category?: GalleryCategory;
  featured?: boolean;
  location?: string;
  image: { asset: { _ref: string }; hotspot?: unknown; crop?: unknown };
  dimensions: { width: number; height: number };
}

async function fromSanity(): Promise<GalleryItem[]> {
  const client = createClient({ projectId, dataset, apiVersion: '2025-01-01', useCdn: false });
  const builder = createImageUrlBuilder(client);
  const photos = await client.fetch<SanityPhoto[]>(
    `*[_type == "galleryPhoto" && defined(image.asset)] | order(featured desc, _createdAt desc) {
      _id, caption, category, featured, location, image,
      "dimensions": image.asset->metadata.dimensions { width, height }
    }`,
  );

  return photos.map((p) => {
    const url = (w: number) => builder.image(p.image).width(w).fit('max').auto('format').quality(75).url();
    const caption = [p.caption, p.location].filter(Boolean).join(' · ') || 'Ceiling project by Drop Ceilings Unlimited';
    return {
      id: p._id,
      alt: caption,
      caption,
      category: p.category ?? 'finished',
      featured: Boolean(p.featured),
      width: p.dimensions.width,
      height: p.dimensions.height,
      thumb: { src: url(800), srcset: THUMB_WIDTHS.map((w) => `${url(w)} ${w}w`).join(', ') },
      full: url(FULL_WIDTH),
    };
  });
}

// ---------------------------------------------------------------- Local fallback

const localFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
});

async function fromLocal(): Promise<GalleryItem[]> {
  return Promise.all(
    localGallery.map(async (entry) => {
      const mod = localFiles[`../assets/gallery/${entry.file}`];
      if (!mod) throw new Error(`Gallery image not found: ${entry.file}`);
      const src = mod.default;
      const thumb = await getImage({ src, widths: THUMB_WIDTHS, format: 'webp', quality: 75 });
      const full = await getImage({ src, width: Math.min(FULL_WIDTH, src.width), format: 'webp', quality: 80 });
      return {
        id: entry.file,
        alt: entry.caption,
        caption: entry.caption,
        category: entry.category,
        featured: Boolean(entry.featured),
        width: src.width,
        height: src.height,
        thumb: { src: thumb.src, srcset: thumb.srcSet.attribute },
        full: full.src,
      };
    }),
  );
}
