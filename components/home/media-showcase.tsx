import { cn } from '@/lib/utils'

const VIDEOS = {
  seated: {
    src: 'https://blobby.wsimg.com/getty/videos/2243958571',
    poster:
      'https://media.gettyimages.com/id/2243958571/video/beautiful-young-brunette-woman-with-white-shirt-and-a-brown-jacket-at-studio.jpg?b=1&s=640x640&k=20&c=_kH8knBczj5u7yD-MpSFzZr13oRWK1xWqMdpHroWoy8=',
    label: 'Model in a taupe blazer posing on a chair in a studio',
  },
  stylist: {
    src: 'https://blobby.wsimg.com/getty/videos/2181867251',
    poster:
      'https://media.gettyimages.com/id/2181867251/video/stylist-ensuring-final-touches-on-a-model.jpg?b=1&s=640x640&k=20&c=u_1Xb_LhJ1qKX14jqaeHqlb1uaifCExvlf0rcdDKsRg=',
    label: 'Stylist adding final touches to a model backstage',
  },
  runway: {
    src: 'https://blobby.wsimg.com/getty/videos/1977977313',
    poster:
      'https://media.gettyimages.com/id/1977977313/video/fashion-show-model-walking-on-a-luxury-catwalk-towards-camera-fashionable-elegant-outfits.jpg?b=1&s=640x640&k=20&c=Oi9AePsffjFHpq2bi8ciieiWkT_n-RCmERgL_CHJqgk=',
    label: 'Model walking a luxury catwalk towards the camera',
  },
}

function VideoCard({ video, className }: { video: (typeof VIDEOS)[keyof typeof VIDEOS]; className?: string }) {
  return (
    <figure className={cn('rounded-lg bg-accent p-3 shadow-md md:p-4', className)}>
      <video
        src={video.src}
        poster={video.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={video.label}
        className="aspect-video w-full bg-foreground object-cover"
      />
    </figure>
  )
}

export function MediaShowcase() {
  return (
    <section aria-label="Agency video highlights" className="mx-auto flex max-w-6xl flex-col gap-12 px-4 pt-24 md:px-6">
      <VideoCard video={VIDEOS.seated} />
      <div className="grid gap-12 md:grid-cols-2">
        <VideoCard video={VIDEOS.stylist} />
        <VideoCard video={VIDEOS.runway} />
      </div>
    </section>
  )
}
