import { defineField, defineType } from 'sanity';

// Kept deliberately small: the owner only needs to add a photo and,
// ideally, one sentence about it.
export const galleryPhoto = defineType({
  name: 'galleryPhoto',
  title: 'Gallery Photo',
  type: 'document',
  fields: [
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (rule) => rule.required().error('Please add a photo.'),
    }),
    defineField({
      name: 'caption',
      title: 'What is in this photo?',
      description:
        'One short sentence, e.g. "Curved ceiling with LED lights in a restaurant". This helps customers (and Google) understand your work.',
      type: 'string',
      validation: (rule) => rule.max(140).warning('A caption makes the photo easier to find on Google.').required(),
    }),
    defineField({
      name: 'category',
      title: 'Stage of the job',
      type: 'string',
      initialValue: 'finished',
      options: {
        layout: 'radio',
        list: [
          { title: 'Finished space', value: 'finished' },
          { title: 'In progress (drywall / finishing)', value: 'in-progress' },
          { title: 'Framing', value: 'framing' },
        ],
      },
    }),
    defineField({
      name: 'location',
      title: 'City (optional)',
      description: 'e.g. "Naperville". Helps people nearby find you.',
      type: 'string',
    }),
    defineField({
      name: 'featured',
      title: 'Show on the home page',
      description: 'Turn on for your best photos. The home page shows up to 6.',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  orderings: [{ title: 'Newest first', name: 'newest', by: [{ field: '_createdAt', direction: 'desc' }] }],
  preview: {
    select: { title: 'caption', subtitle: 'location', media: 'image', featured: 'featured' },
    prepare: ({ title, subtitle, media, featured }) => ({
      title: title || 'Untitled photo (add a caption)',
      subtitle: [featured ? '★ Home page' : null, subtitle].filter(Boolean).join(' · '),
      media,
    }),
  },
});
