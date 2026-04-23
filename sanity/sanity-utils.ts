import { createClient, groq } from "next-sanity"

const client = createClient({
  projectId: "2uny1lna",
  dataset: "production",
  apiVersion: "2026-04-23",
  useCdn: true,
})

export async function getGallery() {
  return client.fetch(
    groq`*[_type == "gallery"] | order(_createdAt desc) {
      _id,
      title,
      slug { current },
      images[] {
        alt,
        title,
        asset->{
          _id,
          url,
          metadata { dimensions { width, height } }
        }
      }
    }`
  )
}