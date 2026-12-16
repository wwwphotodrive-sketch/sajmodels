import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative flex h-[70svh] min-h-[420px] items-end overflow-hidden md:h-[540px]">
      <Image
        src="https://img1.wsimg.com/isteam/getty/2223362038/:/rs=w:1920,m"
        alt="A photographer shooting a model in a professional studio"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-5xl px-6 pb-10">
        <h1 className="text-balance text-center font-heading text-4xl font-bold tracking-tight text-accent md:text-6xl">
          Empowering Your Modeling Journey
        </h1>
      </div>
    </section>
  )
}
