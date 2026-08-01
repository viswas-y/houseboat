import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'd99pfr4y',
  dataset: 'production',
  apiVersion: '2024-03-11',
  useCdn: false, // Set to true in production
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}
