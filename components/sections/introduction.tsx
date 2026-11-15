import { Photo } from "@/components/photo"
import { profile, site } from "@/content/site"

export function Introduction() {
  return (
    <section id="introduction" className="py-16 md:py-28">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
        <div>
          <h1 className="type-h1">{site.authorName}</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink md:text-xl">
            {profile.tagline}
          </p>
          <p className="type-bio mt-6 text-ink-muted">{profile.bio}</p>
        </div>
        <Photo
          slot="P-01"
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          ratio="3/4"
          sizes="(min-width: 1024px) 416px, 100vw"
          priority
        />
      </div>
    </section>
  )
}
