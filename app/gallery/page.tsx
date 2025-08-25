'use client'
export default function Gallery() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Galerie</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="aspect-video card" />
        ))}
      </div>
      <p className="text-sm text-gray-600">Hier erscheinen deine Uploads.</p>
    </div>
  )
}
