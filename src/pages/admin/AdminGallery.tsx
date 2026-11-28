import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

interface Category { id: number; name: string; slug: string; type: string }
interface MediaItem { id: number; url: string; type: string; title: string; caption: string; uploadedAt: string }

export default function AdminGallery() {
  const { token } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCat, setSelectedCat] = useState<Category | null>(null)
  const [media, setMedia] = useState<MediaItem[]>([])
  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const photoInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch('/api/categories').then(r => r.json()).then(setCategories)
  }, [])

  const loadMedia = async (cat: Category, type: 'photos' | 'videos') => {
    setSelectedCat(cat)
    setActiveTab(type)
    const mediaType = type === 'photos' ? 'photo' : 'video'
    const data = await fetch(`/api/media/category/${cat.slug}?type=${mediaType}`).then(r => r.json())
    setMedia(Array.isArray(data) ? data : [])
  }

  const handleUpload = async (files: FileList | null, type: 'photos' | 'videos') => {
    if (!files || !selectedCat) return
    setUploading(true); setProgress(`Uploading ${files.length} ${type}...`); setError(''); setSuccess('')

    const formData = new FormData()
    for (const file of Array.from(files)) formData.append(type, file)

    try {
      const res = await fetch(`/api/media/upload/${type}/${selectedCat.id}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const data = await res.json()
      if (res.ok) {
        setSuccess(`✅ ${data.count} ${type} uploaded successfully!`)
        await loadMedia(selectedCat, type)
      } else {
        setError(data.error || 'Upload failed')
      }
    } catch {
      setError('Upload failed. Check your connection.')
    } finally {
      setUploading(false); setProgress('')
    }
  }

  const handleDelete = async (mediaId: number) => {
    if (!confirm('Delete this media?')) return
    await fetch(`/api/media/${mediaId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
    setMedia(prev => prev.filter(m => m.id !== mediaId))
  }

  const traditional = categories.filter(c => c.type === 'traditional')
  const effects = categories.filter(c => c.type === 'effects')

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar */}
      <div className="w-64 bg-black border-r border-gold-500/20 flex flex-col">
        <div className="p-4 border-b border-gold-500/20 flex items-center gap-3">
          <Link to="/admin" className="text-gold-500/70 hover:text-gold-500 text-sm">← Dashboard</Link>
        </div>
        <div className="p-4 border-b border-gold-500/20">
          <h2 className="font-serif font-bold text-gold-500">Manage Gallery</h2>
          <p className="text-white/40 text-xs mt-1">Select a category to manage</p>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <div className="mb-3">
            <p className="text-gold-500/50 text-xs uppercase tracking-wider font-medium px-2 mb-2">Traditional Events</p>
            {traditional.map(cat => (
              <button key={cat.id} onClick={() => loadMedia(cat, 'photos')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all mb-1 ${selectedCat?.id === cat.id ? 'bg-gold-500/15 text-gold-500 border border-gold-500/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                {cat.name}
              </button>
            ))}
          </div>
          <div>
            <p className="text-gold-500/50 text-xs uppercase tracking-wider font-medium px-2 mb-2">Special Effects</p>
            {effects.map(cat => (
              <button key={cat.id} onClick={() => loadMedia(cat, 'photos')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-all mb-1 ${selectedCat?.id === cat.id ? 'bg-gold-500/15 text-gold-500 border border-gold-500/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto p-8">
        {!selectedCat ? (
          <div className="text-center py-32">
            <div className="text-6xl mb-4">🖼️</div>
            <h2 className="font-serif text-2xl text-white/60">Select a category from the left</h2>
            <p className="text-white/30 mt-2">Then upload photos and videos for that category</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-serif text-3xl font-bold text-white">{selectedCat.name}</h1>
                <p className="text-white/40 mt-1">Manage photos and videos for this category</p>
              </div>
              <a href={`/gallery/${selectedCat.slug}`} target="_blank" rel="noopener noreferrer"
                className="text-gold-500 text-sm border border-gold-500/40 px-4 py-2 rounded-lg hover:bg-gold-500/10 transition-all">
                View on Website ↗
              </a>
            </div>

            {/* Tabs */}
            <div className="flex gap-3 mb-6">
              <button onClick={() => { setActiveTab('photos'); loadMedia(selectedCat, 'photos') }}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'photos' ? 'bg-gold-500 text-black' : 'border border-gold-500/40 text-gold-500'}`}>
                📷 Photos
              </button>
              <button onClick={() => { setActiveTab('videos'); loadMedia(selectedCat, 'videos') }}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all ${activeTab === 'videos' ? 'bg-gold-500 text-black' : 'border border-gold-500/40 text-gold-500'}`}>
                🎬 Videos
              </button>
            </div>

            {/* Upload Section */}
            <div className="card-luxury p-6 mb-6">
              <h3 className="font-serif text-lg font-bold text-gold-500 mb-4">
                Upload {activeTab === 'photos' ? 'Photos' : 'Videos'}
              </h3>
              <div className="border-2 border-dashed border-gold-500/30 rounded-xl p-8 text-center hover:border-gold-500/60 transition-colors cursor-pointer"
                onClick={() => activeTab === 'photos' ? photoInputRef.current?.click() : videoInputRef.current?.click()}>
                <div className="text-5xl mb-3">{activeTab === 'photos' ? '📷' : '🎬'}</div>
                <p className="text-white font-medium mb-1">Click to upload {activeTab}</p>
                <p className="text-white/40 text-sm">
                  {activeTab === 'photos' ? 'JPG, JPEG, PNG, WEBP (max 20MB each)' : 'MP4, WEBM, MOV (max 500MB each)'}
                </p>
                <p className="text-gold-500/60 text-xs mt-2">Multiple files supported</p>
              </div>

              <input ref={photoInputRef} type="file" accept=".jpg,.jpeg,.png,.webp" multiple className="hidden"
                onChange={e => handleUpload(e.target.files, 'photos')} />
              <input ref={videoInputRef} type="file" accept=".mp4,.webm,.mov" multiple className="hidden"
                onChange={e => handleUpload(e.target.files, 'videos')} />

              {uploading && (
                <div className="mt-4">
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gold-500 rounded-full animate-pulse w-full" />
                  </div>
                  <p className="text-gold-500/80 text-sm mt-2 text-center">{progress}</p>
                </div>
              )}
              {success && <p className="mt-3 text-green-400 text-sm text-center">{success}</p>}
              {error && <p className="mt-3 text-red-400 text-sm text-center">{error}</p>}
            </div>

            {/* Media Grid */}
            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-4">
                Uploaded {activeTab === 'photos' ? 'Photos' : 'Videos'} ({media.length})
              </h3>
              {media.length === 0 ? (
                <div className="text-center py-16 card-luxury rounded-2xl">
                  <div className="text-5xl mb-3">{activeTab === 'photos' ? '📷' : '🎬'}</div>
                  <p className="text-white/40">No {activeTab} uploaded yet. Upload above to get started.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {media.map(item => (
                    <div key={item.id} className="relative group card-luxury overflow-hidden">
                      <div className="aspect-square bg-zinc-900 overflow-hidden">
                        {item.type === 'photo' ? (
                          <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <video src={item.url} className="w-full h-full object-cover" muted preload="metadata" />
                          </div>
                        )}
                      </div>
                      <div className="p-2">
                        <p className="text-white/80 text-xs truncate">{item.title}</p>
                        <p className="text-white/40 text-xs">{new Date(item.uploadedAt).toLocaleDateString()}</p>
                      </div>
                      <button onClick={() => handleDelete(item.id)}
                        className="absolute top-2 right-2 w-7 h-7 bg-red-600 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-500">
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
