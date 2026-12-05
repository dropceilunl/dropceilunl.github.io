import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // Owner opens https://<studioHost>.sanity.studio
  studioHost: process.env.SANITY_STUDIO_HOST || 'dropceilings',
  deployment: { autoUpdates: true },
});
