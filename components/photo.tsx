import Image from "next/image"

import type { Ratio } from "@/content/site"
import type { SlotId } from "@/lib/slots"

/**
 * 单个槽位渲染（技术方案 4/9）。
 * E-01：外层按 aspect-ratio 预留高度 + paper-inset 底色，图挂掉只剩色块，不塌陷、不压字。
 * E-03：只允许 object-cover 裁切，禁拉伸。
 */
export function Photo({
  slot,
  src,
  alt,
  ratio,
  sizes,
  priority = false,
  className,
}: {
  slot: SlotId
  src: string
  alt: string
  ratio: Ratio
  sizes: string
  priority?: boolean
  className?: string
}) {
  return (
    <div
      data-slot={slot}
      className={`relative w-full overflow-hidden bg-paper-inset ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover text-transparent"
      />
    </div>
  )
}
