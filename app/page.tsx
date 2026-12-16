import { Hero } from '@/components/home/hero'
import { GalleryCarousel } from '@/components/home/gallery-carousel'
import { MediaShowcase } from '@/components/home/media-showcase'

export default function HomePage() {
  return (
    <>
      <Hero />
      <GalleryCarousel />
      <MediaShowcase />
    </>
  )
}
