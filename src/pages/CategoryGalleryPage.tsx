import { useEffect, useState, useCallback } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'

interface Category { id: number; name: string; slug: string; description: string; type: string }
interface MediaItem { id: number; url: string; type: string; title: string; caption: string; uploadedAt: string }

export default function CategoryGalleryPage() {
  const { slug } = useParams<{ slug: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = searchParams.get('tab') || 'photos'
  const [category, setCategory] = useState<Category | null>(null)
  const [photos, setPhotos] = useState<MediaItem[]>([])
  const [videos, setVideos] = useState<MediaItem[]>([])
  const [loading, setLoading] = useState(true)
  const [lightbox, setLightbox] = useState<{ url: string; title: string; type: string } | null>(null)

  const setTab = (tab: string) => setSearchParams({ tab })

  useEffect(() => {
    if (!slug) return
    setLoading(true)

    Promise.all([
      fetch(`/api/categories/${slug}`).then(r => r.json()),
      fetch(`/api/media/category/${slug}?type=photo`).then(r => r.json()),
      fetch(`/api/media/category/${slug}?type=video`).then(r => r.json()),
    ]).then(([cat, photos, videos]) => {
      setCategory(cat)
      setPhotos(Array.isArray(photos) ? photos : [])
      setVideos(Array.isArray(videos) ? videos : [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [slug])

  const closeLightbox = useCallback(() => setLightbox(null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeLightbox() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeLightbox])

  if (loading) return (
    <div className="bg-black min-h-screen flex items-center justify-center pt-20">
      <div className="text-gold-500 text-xl">Loading gallery...</div>
    </div>
  )

  if (!category) return (
    <div className="bg-black min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <p className="text-white/60 mb-4">Category not found</p>
        <Link to="/services" className="btn-gold">Back to Services</Link>
      </div>
    </div>
  )

  return (
    <div className="bg-black min-h-screen pt-24 pb-16">
      {/* Header */}
      <div className="text-center py-16 px-4" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.08) 0%, transparent 60%)' }}>
        <Link to="/services" className="text-gold-500/70 hover:text-gold-500 text-sm mb-4 inline-block">← Back to Services</Link>
        <h1 className="section-title mb-4">{category.name}</h1>
        <div className="gold-divider" />
        <p className="text-white/60 max-w-xl mx-auto mt-4">{category.description}</p>
        <Link to={`/contact?event=${category.name}`} className="btn-gold mt-6 inline-block">Enquire Now</Link>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-4 px-4 mb-10">
        <button onClick={() => setTab('photos')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'photos' ? 'bg-gold-500 text-black' : 'border border-gold-500/40 text-gold-500 hover:bg-gold-500/10'}`}>
          📷 Photos ({photos.length})
        </button>
        <button onClick={() => setTab('videos')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === 'videos' ? 'bg-gold-500 text-black' : 'border border-gold-500/40 text-gold-500 hover:bg-gold-500/10'}`}>
          🎬 Videos ({videos.length})
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Photos Tab */}
        {activeTab === 'photos' && (
          photos.length === 0 ? (
            <div className="text-center py-20 text-white/40">
              <div className="text-6xl mb-4">📷</div>
              <p>No photos uploaded yet for this category.</p>
            </div>
          ) : (
            <div className="masonry-grid">
              {photos.map(photo => (
                <div key={photo.id} className="masonry-item group relative overflow-hidden rounded-xl cursor-pointer"
                  onClick={() => setLightbox({ url: photo.url, title: photo.title, type: 'photo' })}>
                  <img src={photo.url} alt={photo.title} loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-xl" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-end p-4">
                    <div>
                      <p className="text-white font-medium text-sm">{photo.title}</p>
                      {photo.caption && <p className="text-white/70 text-xs mt-1">{photo.caption}</p>}
                    </div>
                    <div className="ml-auto text-white/80 text-2xl">🔍</div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          videos.length === 0 ? (
            <div className="text-center py-20 text-white/40">
              <div className="text-6xl mb-4">🎬</div>
              <p>No videos uploaded yet for this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map(video => (
                <div key={video.id} className="card-luxury overflow-hidden group cursor-pointer"
                  onClick={() => setLightbox({ url: video.url, title: video.title, type: 'video' })}>
                  <div className="relative bg-zinc-900 h-48 flex items-center justify-center">
                    <video src={video.url} className="w-full h-full object-cover" muted preload="metadata" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <div className="w-16 h-16 rounded-full bg-gold-500 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                        <span className="text-black text-2xl ml-1">▶</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-white font-medium">{video.title}</h4>
                    {video.caption && <p className="text-white/60 text-sm mt-1">{video.caption}</p>}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/95 lightbox-overlay flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-4 right-4 text-white/80 hover:text-white text-4xl z-10 w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10" onClick={closeLightbox}>✕</button>
          <div className="max-w-5xl max-h-screen w-full" onClick={e => e.stopPropagation()}>
            {lightbox.type === 'photo' ? (
              <img src={lightbox.url} alt={lightbox.title} className="max-w-full max-h-screen object-contain mx-auto rounded-xl shadow-2xl" />
            ) : (
              <video src={lightbox.url} controls autoPlay className="max-w-full max-h-screen mx-auto rounded-xl shadow-2xl" style={{ maxHeight: '80vh' }} />
            )}
            <p className="text-white/80 text-center mt-4 font-medium">{lightbox.title}</p>
          </div>
        </div>
      )}
    </div>
  )
}
