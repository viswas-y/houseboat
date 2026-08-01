import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Homepage Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTagline',
      title: 'Hero Tagline (e.g. Alleppey\'s Finest Backwater Escapes)',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'heroTitle',
      title: 'Hero Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Contact Number (with country code, e.g., 919876543210)',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'trustStats',
      title: 'Trust Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'statItem',
          title: 'Stat Item',
          fields: [
            { name: 'value', title: 'Stat Value (e.g., 15+)', type: 'string' },
            { name: 'label', title: 'Stat Label (e.g., Years Running)', type: 'string' }
          ]
        }
      ]
    }),
    defineField({
      name: 'boardingJettyName',
      title: 'Boarding Jetty Name',
      type: 'string'
    }),
    defineField({
      name: 'boardingJettyAddress',
      title: 'Boarding Jetty Address',
      type: 'string'
    }),
    defineField({
      name: 'boardingTimeDetails',
      title: 'Boarding Time Details (e.g. Standard check-in is 12:00 PM)',
      type: 'string'
    })
  ]
})
