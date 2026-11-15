import { Photo } from "@/components/photo"
import { SectionLabel } from "@/components/section-label"
import { photos, site } from "@/content/site"
import { sizesForSpan, slotById, spanClass } from "@/lib/slots"

export function MyWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className="py-16 md:py-28">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <SectionLabel>{site.sectionLabels.work}</SectionLabel>
        <h2 id="work-heading" className="type-h2">
          {site.workHeading}
        </h2>
        {/* 照片少于槽位时按实际数量渲染，不凑空格子（R-06 / E-02） */}
        <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-12">
          {photos.map((photo) => {
            const slot = slotById(photo.id)
            return (
              <li
                key={photo.id}
                className={spanClass(slot.span)}
                // 类别在当前布局不显示（§8.2：非分组布局仅作为数据字段），但留在 DOM 供 R-05 核对
                data-category={photo.category}
              >
                <Photo
                  slot={photo.id}
                  src={photo.src}
                  alt={photo.alt}
                  ratio={photo.ratio}
                  sizes={sizesForSpan(slot.span)}
                  priority={photo.id === "W-01"}
                />
                <p className="type-meta mt-2">
                  {photo.caption}
                  {photo.year ? ` · ${photo.year}` : ""}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
