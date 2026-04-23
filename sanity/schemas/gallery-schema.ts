import { Rule } from "sanity"

const gallerySchema = {
    name: 'gallery',
    title: 'Gallery',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'string',
        },
        {
            name: 'slug',
            type: 'slug',
            title: 'Slug',
            options: {
                source: 'title',
            },
        },
        {
  name: 'images',
  type: 'array',
  title: 'Images',
  of: [
    {
      type: 'image',
      title: 'Image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
          description: 'Describe the image for screen readers and SEO.',
          validation: (Rule: Rule) => Rule.required(),
        },
        {
          name: 'title',
          type: 'string',
          title: 'Title (optional)',
        },
      ],
    },
  ],
}
    ],
}

export default gallerySchema