import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { galleryPhoto } from './schemaTypes/galleryPhoto';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

if (!projectId) {
  throw new Error('Set SANITY_STUDIO_PROJECT_ID in studio/.env (see studio/.env.example).');
}

export default defineConfig({
  name: 'default',
  title: 'Drop Ceilings Unlimited',
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: 'Gallery',
      // Only show the one thing the owner manages.
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            S.listItem()
              .title('Gallery Photos')
              .schemaType('galleryPhoto')
              .child(S.documentTypeList('galleryPhoto').title('Gallery Photos').defaultOrdering([{ field: '_createdAt', direction: 'desc' }])),
          ]),
    }),
  ],
  schema: { types: [galleryPhoto] },
  document: {
    // Hide "duplicate" etc. to keep the menu simple.
    actions: (prev) => prev.filter(({ action }) => action !== 'duplicate'),
  },
});
