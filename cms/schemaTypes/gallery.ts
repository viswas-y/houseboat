import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'gallery',
  title: 'Media Gallery',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Image', value: 'image' },
          { title: 'Video', value: 'video' }
        ]
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'image',
      title: 'Image File',
      type: 'image',
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.mediaType !== 'image'
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video Embed URL (YouTube/Vimeo)',
      type: 'url',
      hidden: ({ parent }) => parent?.mediaType !== 'video'
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Houseboat', value: 'houseboat' },
          { title: 'Kayaking', value: 'kayaking' },
          { title: 'Shikara', value: 'shikara' },
          { title: 'Village Life', value: 'village' },
          { title: 'Sunsets', value: 'sunset' }
        ]
      },
      validation: Rule => Rule.required()
    })
  ]
})
