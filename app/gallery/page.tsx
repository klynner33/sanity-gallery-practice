import { getGallery } from '@/sanity/sanity-utils'
import Image from 'next/image'
import Link from 'next/link'

export const revalidate = 60 // revalidate every 60 seconds

type GalleryDocument = {
  _id: string
  title?: string
  slug?: { current?: string }
  images?: GalleryImage[] | null
}

type GalleryImage = {
  alt?: string
  title?: string
  asset?: {
    _id?: string
    url?: string
    metadata?: {
      dimensions?: { width?: number; height?: number }
    }
  } | null
}

async function gallery() {
  const galleries = await getGallery()

  const images = galleries.flatMap((doc: GalleryDocument) => doc.images ?? [])

  return (
    <div>
      <h2 className='text-2xl font-bold text-center'>Gallery page</h2>
      <Link href="/" className='text-blue-500 hover:text-blue-700 underline text-center block'>Back to home</Link>
      <div className='gallery-image-container'>
      {images.map((image: GalleryImage) => {
        const url = image.asset?.url
        const w = image.asset?.metadata?.dimensions?.width
        const h = image.asset?.metadata?.dimensions?.height
        if (!url || !w || !h) return null

        return (
          <Image
            key={url}
            src={url}
            alt={image.alt ?? ''}
            width={w}
            height={h}
            
          />
        )
      })}
      </div>
    </div>
  )
}

export default gallery