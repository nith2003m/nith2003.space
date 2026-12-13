import { useEffect, useState } from 'react'
import { supabase } from "../../supabase";
import { Award, Upload, Trash2, ImageIcon, Plus, ExternalLink, ArrowDown, ArrowUp } from 'lucide-react'

const Card = ({ children, className = '' }) => (
  <div className={`relative group ${className}`}>
    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10 group-hover:opacity-25 transition duration-500" />
    <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl h-full">
      {children}
    </div>
  </div>
)

const SkeletonCard = () => (
  <div className="relative">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10" />
    <div className="relative bg-white/5 border border-white/12 rounded-2xl overflow-hidden">
      <div className="w-full aspect-[16/11.5] bg-white/5 animate-pulse" />
    </div>
  </div>
)

const CertCard = ({ cert, onDelete, onMove, index, total, deleting }) => {
  const [imgLoaded, setImgLoaded] = useState(false)

  return (
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10 group-hover:opacity-30 transition duration-500" />
      <div className="relative aspect-[16/11.5] bg-[#080816] border border-white/12 overflow-hidden">
        {/* Skeleton shown until image loads */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-white/5 animate-pulse" />
        )}
        <img
          src={cert.Img}
          alt="Certificate"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-contain transition-opacity duration-300 ${imgLoaded ? 'block' : 'hidden'}`}
          style={{ aspectRatio: '16 / 11.5' }}
        />
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-white/10 px-2 py-2">
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onMove(index, -1)} disabled={index === 0} aria-label={`Move certificate ${index + 1} up`} title="Move up" className="rounded-lg border border-white/10 p-1.5 text-gray-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-30">
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => onMove(index, 1)} disabled={index === total - 1} aria-label={`Move certificate ${index + 1} down`} title="Move down" className="rounded-lg border border-white/10 p-1.5 text-gray-400 hover:text-white disabled:cursor-not-allowed disabled:opacity-30">
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
        <button type="button" onClick={() => onDelete(cert.id)} disabled={deleting} className="flex items-center gap-1 rounded-lg border border-red-500/20 px-2 py-1.5 text-xs text-red-300 hover:bg-red-500/10 disabled:opacity-50">
          <Trash2 className="h-3 w-3" /> {deleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
      {cert.credential_url && (
        <a
          href={cert.credential_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border-t border-white/10 px-3 py-2 text-xs text-indigo-300 hover:text-white transition-colors"
        >
          <ExternalLink className="h-3.5 w-3.5" /> Credential link
        </a>
      )}
    </div>
  )
}

export default function Certificates() {
  const [certs, setCerts] = useState([])
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [loading, setLoading] = useState(true)
  const [credentialUrl, setCredentialUrl] = useState('')
  const [savingOrder, setSavingOrder] = useState(false)
  const [orderChanged, setOrderChanged] = useState(false)
  const [orderMessage, setOrderMessage] = useState('')
  const [deletingId, setDeletingId] = useState(null)

  const fetchCerts = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('certificates').select('*').order('order_index', { ascending: true }).order('id', { ascending: true })
    if (error) {
      setOrderMessage(`Could not load certificates: ${error.message}`)
      setLoading(false)
      return
    }
    setCerts(data || [])
    setOrderChanged(false)
    setLoading(false)
  }

  useEffect(() => { fetchCerts() }, [])

  const moveCertificate = (fromIndex, direction) => {
    const toIndex = fromIndex + direction
    if (toIndex < 0 || toIndex >= certs.length) return
    setCerts(current => {
      const reordered = [...current]
      ;[reordered[fromIndex], reordered[toIndex]] = [reordered[toIndex], reordered[fromIndex]]
      return reordered
    })
    setOrderChanged(true)
    setOrderMessage('')
  }

  const saveOrder = async () => {
    setSavingOrder(true)
    setOrderMessage('')
    for (const [index, cert] of certs.entries()) {
      const { data, error } = await supabase
        .from('certificates')
        .update({ order_index: index + 1 })
        .eq('id', cert.id)
        .select('id')
        .maybeSingle()
      if (error || !data) {
        setOrderMessage(error ? `Could not save order: ${error.message}` : 'No certificate order was updated. Sign in with an admin account and try again.')
        setSavingOrder(false)
        return
      }
    }
    setCerts(current => current.map((cert, index) => ({ ...cert, order_index: index + 1 })))
    setOrderChanged(false)
    setOrderMessage('Certificate order saved.')
    setSavingOrder(false)
  }

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
  }

  const uploadImage = async () => {
    if (!file) return
    const trimmedCredentialUrl = credentialUrl.trim()
    if (trimmedCredentialUrl && !/^https?:\/\//i.test(trimmedCredentialUrl)) {
      window.alert('Enter a credential URL that starts with http:// or https://.')
      return
    }
    setUploading(true)
    const fileName = `cert-${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage.from('certificate-images').upload(fileName, file)
    if (uploadError) {
      setUploading(false)
      window.alert(`Could not upload certificate image: ${uploadError.message}`)
      return
    }
    const { data } = supabase.storage.from('certificate-images').getPublicUrl(fileName)
    const nextOrder = Math.max(0, ...certs.map(cert => Number(cert.order_index) || 0)) + 1
    const { error } = await supabase.from('certificates').insert({ Img: data.publicUrl, credential_url: trimmedCredentialUrl || null, order_index: nextOrder })
    if (error) {
      setUploading(false)
      window.alert(`Could not save certificate: ${error.message}`)
      return
    }
    setFile(null); setPreview(null); setCredentialUrl(''); setUploading(false)
    fetchCerts()
  }

  const deleteCert = async (id) => {
    if (!confirm('Delete this certificate?')) return
    setDeletingId(id)
    setOrderMessage('')
    const { data, error } = await supabase
      .from('certificates')
      .delete()
      .eq('id', id)
      .select('id')
      .maybeSingle()
    setDeletingId(null)
    if (error) {
      setOrderMessage(`Could not delete certificate: ${error.message}`)
      return
    }
    if (!data) {
      setOrderMessage('No certificate was deleted. Sign in with an admin account and try again.')
      return
    }
    await fetchCerts()
    setOrderMessage('Certificate deleted.')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-xl blur opacity-50" />
          <div className="relative w-9 h-9 bg-[#030014] rounded-xl border border-white/15 flex items-center justify-center">
            <Award className="w-4 h-4 text-indigo-400" />
          </div>
        </div>
        <div className="flex-1">
          <h1 className="text-xl sm:text-2xl font-bold text-white">Certificates</h1>
          <p className="text-gray-500 text-xs">
            {loading ? 'Loading...' : `${certs.length} certificates total`}
          </p>
        </div>
        {certs.length > 1 && <button type="button" onClick={saveOrder} disabled={!orderChanged || savingOrder} className="ml-auto rounded-xl border border-indigo-500/30 px-4 py-2.5 text-sm text-indigo-200 hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-40">{savingOrder ? 'Saving order...' : 'Save Order'}</button>}
      </div>
      {orderMessage && <p role="status" className="-mt-4 text-xs text-indigo-300">{orderMessage}</p>}

      {/* Upload Card */}
      <Card>
        <div className="p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-indigo-400" /> Upload Certificate
          </h2>

          <label
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
            className={`flex flex-col items-center justify-center w-full min-h-[160px] rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
              dragOver ? 'border-indigo-400/60 bg-indigo-500/10' : 'border-white/12 bg-white/4 hover:border-indigo-500/35 hover:bg-white/7'
            }`}
          >
            {preview ? (
              <img src={preview} alt="preview" className="max-h-40 object-contain rounded-lg p-2" />
            ) : (
              <div className="text-center space-y-2 p-6">
                <div className="w-11 h-11 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto">
                  <ImageIcon className="w-5 h-5 text-indigo-400" />
                </div>
                <p className="text-sm text-gray-300">Drag & drop or click to upload</p>
                <p className="text-xs text-gray-600">PNG, JPG, WEBP · recommended 1600 × 1150 px</p>
              </div>
            )}
            <input type="file" accept="image/*" onChange={e => handleFile(e.target.files[0])} className="hidden" />
          </label>

          <p className="text-xs leading-relaxed text-gray-500">
            Use a clear landscape scan or image around 16:11.5 (1600 × 1150 px; minimum 1400 × 1000 px). Keep the full certificate and its edges in frame. The public card now fits the whole image without cropping; visitors can open it full size.
          </p>

          <div className="space-y-1.5">
            <label htmlFor="credential-url" className="text-xs text-indigo-300/70 uppercase tracking-wider font-medium">
              Credential URL (optional)
            </label>
            <input
              id="credential-url"
              type="url"
              value={credentialUrl}
              onChange={(event) => setCredentialUrl(event.target.value)}
              placeholder="https://coursera.org/verify/..."
              className="w-full bg-[#0d0d22] border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 placeholder-gray-600 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          {file && (
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <p className="text-xs text-gray-400 truncate flex-1">{file.name}</p>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => { setFile(null); setPreview(null) }}
                  className="px-3 py-1.5 rounded-xl border border-white/10 text-gray-500 hover:text-white text-xs transition-colors">
                  Clear
                </button>
                <button onClick={uploadImage} disabled={uploading} className="relative group/u">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-60 blur group-hover/u:opacity-100 transition duration-300" />
                  <div className="relative flex items-center gap-2 px-4 py-1.5 bg-[#030014] rounded-xl border border-white/10">
                    {uploading ? <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" /> : <Upload className="w-3.5 h-3.5 text-indigo-400" />}
                    <span className="text-xs text-gray-200">{uploading ? 'Uploading...' : 'Upload'}</span>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : certs.length === 0 ? (
        <Card>
          <div className="p-16 text-center">
            <Award className="w-10 h-10 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No certificates yet.</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {certs.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} onDelete={deleteCert} deleting={deletingId === cert.id} onMove={moveCertificate} index={index} total={certs.length} />
          ))}
        </div>
      )}
    </div>
  )
}
