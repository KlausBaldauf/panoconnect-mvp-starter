'use client'
import PanoViewer from '@/components/PanoViewer'

export default function ViewerPage() {
  return (
    <div>
      <h1>Viewer</h1>
      <PanoViewer imageUrl="https://example.com/pano.jpg" />
    </div>
  )
}
