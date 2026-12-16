'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const SLIDES: { id: string; ratio: number }[] = [
  { id: '1480847884', ratio: 3 / 2 },
  { id: '1798394367', ratio: 3 / 2 },
  { id: '2247913288', ratio: 2 / 3 },
  { id: '1559238580', ratio: 2 / 3 },
  { id: '699800090', ratio: 1 },
  { id: '1955249428', ratio: 300 / 470 },
  { id: '1128990864', ratio: 5 / 2 },
  { id: '1975909081', ratio: 3 / 2 },
  { id: '935521440', ratio: 3 / 2 },
  { id: '1130319851', ratio: 4 / 3 },
  { id: '864352446', ratio: 2 / 3 },
  { id: '1975911212', ratio: 300 / 449 },
  { id: '2244488655', ratio: 3 / 2 },
  { id: '1975913652', ratio: 2 / 3 },
  { id: '1126927773', ratio: 2 / 3 },
  { id: '2192294316', ratio: 300 / 390 },
  { id: '2276515804', ratio: 3 / 2 },
  { id: '1267704521', ratio: 3 / 2 },
]

const imageUrl = (id: string, width: number) => `https://img1.wsimg.com/isteam/getty/${id}/:/rs=w:${width}`
const thumbUrl = (id: string) =>
  `https://img1.wsimg.com/isteam/getty/${id}/:/rs=w:140,h:140,cg:true,m/cr=w:140,h:140,a:cc`

export function GalleryCarousel() {
  const [index, setIndex] = useState(0)
  const [offset, setOffset] = useState(0)
  const viewportRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLLIElement | null)[]>([])
  const thumbsRef = useRef<HTMLDivElement>(null)
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([])

  const go = (delta: number) => setIndex((i) => (i + delta + SLIDES.length) % SLIDES.length)

  const measure = useCallback(() => {
    const viewport = viewportRef.current
    const slide = slideRefs.current[index]
    if (!viewport || !slide) return
    setOffset(viewport.clientWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2))
  }, [index])

  useLayoutEffect(() => {
    measure()
  }, [measure])

  useEffect(() => {
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  useEffect(() => {
    const strip = thumbsRef.current
    const thumb = thumbRefs.current[index]
    if (!strip || !thumb) return
    strip.scrollTo({ left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2, behavior: 'smooth' })
  }, [index])

  const scrollThumbs = (direction: number) => {
    thumbsRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' })
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Model portfolio slideshow"
      className="mx-auto flex max-w-6xl flex-col gap-4 px-4 pt-12 md:px-6"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1)
        if (e.key === 'ArrowRight') go(1)
      }}
    >
      <div ref={viewportRef} className="group relative h-[360px] overflow-hidden md:h-[600px]">
        <ul
          className="flex h-full gap-1.5 transition-transform duration-500 ease-out"
          style={{ transform: `translateX(${offset}px)` }}
        >
          {SLIDES.map((slide, i) => (
            <li
              key={slide.id}
              ref={(el) => {
                slideRefs.current[i] = el
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
              aria-hidden={i !== index}
              className={cn(
                'h-full shrink-0 overflow-hidden rounded-md transition-opacity duration-500',
                i === index ? 'opacity-100' : 'cursor-pointer opacity-30',
              )}
              style={{ aspectRatio: slide.ratio }}
              onClick={() => setIndex(i)}
            >
              <img
                src={imageUrl(slide.id, 1160)}
                alt={`SAJ Models portfolio photo ${i + 1}`}
                loading={Math.abs(i - index) <= 2 ? 'eager' : 'lazy'}
                className="size-full object-cover"
              />
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/50 text-background transition hover:bg-foreground/70 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <ChevronLeft className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-foreground/50 text-background transition hover:bg-foreground/70 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <ChevronRight className="size-6" />
        </button>
      </div>

      <div className="relative">
        <div ref={thumbsRef} className="flex gap-2.5 overflow-x-auto scroll-smooth [scrollbar-width:none]">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              ref={(el) => {
                thumbRefs.current[i] = el
              }}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={cn(
                'size-[70px] shrink-0 overflow-hidden rounded-md border-2 transition',
                i === index ? 'border-brand' : 'border-transparent opacity-90 hover:opacity-100',
              )}
            >
              <img src={thumbUrl(slide.id)} alt="" loading="lazy" className="size-full object-cover" />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => scrollThumbs(-1)}
          aria-label="Scroll thumbnails left"
          className="absolute inset-y-0 left-0 flex w-8 items-center justify-center bg-foreground/40 text-background"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollThumbs(1)}
          aria-label="Scroll thumbnails right"
          className="absolute inset-y-0 right-0 flex w-8 items-center justify-center bg-foreground/40 text-background"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </section>
  )
}
