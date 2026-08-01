import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'experience',
  title: 'Experiences & Vessels',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'type',
      title: 'Vessel/Tour Type',
      type: 'string',
      options: {
        list: [
          { title: 'Houseboat', value: 'houseboat' },
          { title: 'Sharing Houseboat', value: 'sharing' },
          { title: 'Shikara', value: 'shikara' },
          { title: 'Kayaking', value: 'kayaking' },
          { title: 'Speedboat', value: 'speedboat' }
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'price',
      title: 'Price Display (e.g. ₹12,000 / night)',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'tag',
      title: 'Highlight Tag (e.g. Luxury, Eco-Adventure)',
      type: 'string'
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }]
    }),
    defineField({
      name: 'inclusions',
      title: 'Inclusions List',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'itinerary',
      title: 'Itinerary / Timeline',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'timelineItem',
          title: 'Timeline Item',
          fields: [
            { name: 'time', title: 'Time (e.g. 12:00 PM)', type: 'string' },
            { name: 'title', title: 'Activity Title', type: 'string' },
            { name: 'description', title: 'Activity Description', type: 'text' }
          ]
        }
      ]
    })
  ]
})
