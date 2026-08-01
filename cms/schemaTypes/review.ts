import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'review',
  title: 'Guest Reviews',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Guest Name',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'location',
      title: 'Guest Location (e.g. London, UK)',
      type: 'string'
    }),
    defineField({
      name: 'text',
      title: 'Review Text',
      type: 'text',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      validation: Rule => Rule.required().min(1).max(5)
    }),
    defineField({
      name: 'date',
      title: 'Review Date',
      type: 'date',
      validation: Rule => Rule.required()
    })
  ]
})
