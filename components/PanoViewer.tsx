'use client'
import { useEffect, useRef } from 'react'
import { Viewer } from '@photo-sphere-viewer/core'
import '@photo-sphere-viewer/core/index.css'

type Props = { imageUrl: string }

export default function PanoViewer({ imageUrl }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return
    const v = new Viewer({
      container: containerRef.current,
      panorama: imageUrl,
      navbar: ['zoom', 'fullscreen'],
      touchmoveTwoFingers: true,
    })
    return () => v.destroy()
  }, [imageUrl])

  return <div ref={containerRef} className="h-[70vh] w-full rounded-xl overflow-hidden border" />
}
