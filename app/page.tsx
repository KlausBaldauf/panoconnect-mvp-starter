export default function Home() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-100 to-indigo-100 p-8 sm:p-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-3">Willkommen bei PanoConnect</h1>
        <p className="text-gray-700 max-w-2xl">
          Lade 360°‑Fotos und ‑Videos hoch, teile Galerien mit Kunden und zeige Panoramen im integrierten Viewer.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="/dashboard" className="btn">Loslegen</a>
          <a href="/gallery" className="btn bg-white text-black ring-1 ring-black/10 hover:bg-gray-50">Galerie ansehen</a>
        </div>
      </section>

      {/* Features */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Upload', desc: 'JPG & MP4 in Supabase speichern.' },
          { title: '360° Viewer', desc: 'Equirect‑Fotos im Viewer erkunden.' },
          { title: 'Freigaben', desc: 'Teile Galerien mit einem Link.' },
        ].map((f) => (
          <div key={f.title} className="card p-6">
            <h3 className="font-semibold mb-1">{f.title}</h3>
            <p className="text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
