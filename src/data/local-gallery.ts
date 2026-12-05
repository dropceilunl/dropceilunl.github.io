// Fallback gallery used when Sanity isn't configured (and the seed data for
// the one-time import into Sanity). Once Sanity is live, the owner manages
// photos there and this file is only a backup.
export type GalleryCategory = 'finished' | 'in-progress' | 'framing';

export const categoryLabels: Record<GalleryCategory, string> = {
  finished: 'Finished Spaces',
  'in-progress': 'Drywall & Finishing',
  framing: 'Framing',
};

export interface LocalGalleryEntry {
  file: string;
  caption: string;
  category: GalleryCategory;
  featured?: boolean;
}

export const localGallery: LocalGalleryEntry[] = [
  { file: 'drop_ceiling_gallery18.jpeg', caption: 'Spiral ceiling with green LED cove lighting and crystal chandelier in a nail salon', category: 'finished', featured: true },
  { file: 'drop_ceiling_gallery1.jpeg', caption: 'Finished salon with curved, textured soffits and recessed lighting', category: 'finished', featured: true },
  { file: 'drop_ceiling_gallery9.jpeg', caption: 'Restaurant ceiling with LED-lit curved soffit and chandelier centerpiece', category: 'finished', featured: true },
  { file: 'drop_ceiling_gallery20.jpeg', caption: 'Layered curved soffits over a salon work area', category: 'finished' },
  { file: 'drop_ceiling_gallery17.jpeg', caption: 'Tray ceiling with lit perimeter and suspended grid center', category: 'in-progress', featured: true },
  { file: 'drop_ceiling_gallery8.jpeg', caption: 'Tiered ring soffits with built-in lighting coves', category: 'in-progress', featured: true },
  { file: 'drop_ceiling_gallery12.jpeg', caption: 'Large spiral soffit with drum feature, ready for finishing', category: 'in-progress' },
  { file: 'drop_ceiling_gallery2.jpeg', caption: 'Concentric ring soffit and curved bulkheads in a commercial space', category: 'in-progress' },
  { file: 'drop_ceiling_gallery3.jpeg', caption: 'Multi-level ring ceiling with recessed lights', category: 'in-progress' },
  { file: 'drop_ceiling_gallery4.jpeg', caption: 'Oval tiered ceiling feature above a storefront', category: 'in-progress' },
  { file: 'drop_ceiling_gallery5.jpeg', caption: 'Curved soffits and wall niches during drywall', category: 'in-progress' },
  { file: 'drop_ceiling_gallery7.jpeg', caption: 'Wave-shaped multi-level ceiling during taping', category: 'in-progress', featured: true },
  { file: 'drop_ceiling_gallery14.jpeg', caption: 'Sweeping curved ceiling across an open commercial floor', category: 'in-progress' },
  { file: 'drop_ceiling_gallery15.jpeg', caption: 'Elliptical tray ceiling with recessed lighting', category: 'in-progress' },
  { file: 'drop_ceiling_gallery6.jpeg', caption: 'Concentric ring framing with lights installed', category: 'framing' },
  { file: 'drop_ceiling_gallery10.jpeg', caption: 'Steel framing for a large circular ceiling feature', category: 'framing' },
  { file: 'drop_ceiling_gallery11.jpeg', caption: 'Metal-stud framing for curved ceiling soffits', category: 'framing' },
  { file: 'drop_ceiling_gallery13.jpeg', caption: 'Ring and soffit framing above a storefront entrance', category: 'framing' },
  { file: 'drop_ceiling_gallery16.jpeg', caption: 'Curved metal track framing for a two-story feature', category: 'framing' },
];
