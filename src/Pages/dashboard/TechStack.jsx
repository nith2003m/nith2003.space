import { useEffect, useState } from 'react'
import { supabase } from '../../supabase'
import { ArrowDown, ArrowUp, ImageIcon, Pencil, Plus, Save, Trash2, Upload, X } from 'lucide-react'

const inputClass = 'w-full rounded-xl border border-white/10 bg-[#0d0d22] px-4 py-2.5 text-sm text-gray-200 outline-none placeholder:text-gray-600 focus:border-indigo-500/60'

export default function TechStack() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [name, setName] = useState('')
  const [logoUrl, setLogoUrl] = useState('')
  const [logoFile, setLogoFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [savingOrder, setSavingOrder] = useState(false)
  const [orderChanged, setOrderChanged] = useState(false)
  const [message, setMessage] = useState('')

  const fetchItems = async () => {
    setLoading(true)
    const { data, error } = await supabase.from('tech_stacks').select('*').order('order_index', { ascending: true }).order('id', { ascending: true })
    if (error) setMessage(`Could not load tools: ${error.message}`)
    else setItems(data || [])
    setOrderChanged(false)
    setLoading(false)
  }

  useEffect(() => { fetchItems() }, [])

  const resetForm = () => {
    setEditorOpen(false)
    setEditing(null)
    setName('')
    setLogoUrl('')
    setLogoFile(null)
    setPreviewUrl('')
  }

  const openForm = (item = null) => {
    setEditorOpen(true)
    setEditing(item)
    setName(item?.name || '')
    setLogoUrl(item?.logo_url || '')
    setLogoFile(null)
    setPreviewUrl(item?.logo_url || '')
    setMessage('')
  }

  const chooseLogo = (file) => {
    if (!file) return
    setLogoFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  const saveItem = async (event) => {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanUrl = logoUrl.trim()
    if (!cleanName) return
    if (!logoFile && cleanUrl && !cleanUrl.startsWith('/') && !/^https?:\/\//i.test(cleanUrl)) {
      setMessage('Use a site path such as /reactjs.svg or a full https:// image URL.')
      return
    }

    setSaving(true)
    setMessage('')
    let finalLogoUrl = cleanUrl
    if (logoFile) {
      const safeFileName = logoFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')
      const path = `tech-icons/${Date.now()}-${safeFileName}`
      const { error: uploadError } = await supabase.storage.from('project-images').upload(path, logoFile)
      if (uploadError) {
        setMessage(`Could not upload logo: ${uploadError.message}`)
        setSaving(false)
        return
      }
      finalLogoUrl = supabase.storage.from('project-images').getPublicUrl(path).data.publicUrl
    }

    const wasEditing = Boolean(editing)
    const payload = { name: cleanName, logo_url: finalLogoUrl }
    const result = editing
      ? await supabase.from('tech_stacks').update(payload).eq('id', editing.id)
      : await supabase.from('tech_stacks').insert({ ...payload, order_index: Math.max(0, ...items.map(item => Number(item.order_index) || 0)) + 1 })
    if (result.error) {
      setMessage(`Could not save tool: ${result.error.message}`)
      setSaving(false)
      return
    }
    setSaving(false)
    resetForm()
    await fetchItems()
    setMessage(wasEditing ? 'Tool updated.' : 'Tool added.')
  }

  const moveItem = (fromIndex, direction) => {
    const toIndex = fromIndex + direction
    if (toIndex < 0 || toIndex >= items.length) return
    setItems(current => {
      const reordered = [...current]
      ;[reordered[fromIndex], reordered[toIndex]] = [reordered[toIndex], reordered[fromIndex]]
      return reordered
    })
    setOrderChanged(true)
    setMessage('')
  }

  const saveOrder = async () => {
    setSavingOrder(true)
    setMessage('')
    for (const [index, item] of items.entries()) {
      const { error } = await supabase.from('tech_stacks').update({ order_index: index + 1 }).eq('id', item.id)
      if (error) {
        setMessage(`Could not save order: ${error.message}`)
        setSavingOrder(false)
        return
      }
    }
    setItems(current => current.map((item, index) => ({ ...item, order_index: index + 1 })))
    setOrderChanged(false)
    setSavingOrder(false)
    setMessage('Tool order saved.')
  }

  const deleteItem = async (item) => {
    if (!window.confirm(`Delete ${item.name} from the tech stack?`)) return
    const { error } = await supabase.from('tech_stacks').delete().eq('id', item.id)
    if (error) {
      setMessage(`Could not delete tool: ${error.message}`)
      return
    }
    await fetchItems()
    setMessage(`${item.name} deleted.`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white sm:text-2xl">Tech Stack</h1>
          <p className="mt-1 text-xs text-gray-500">Add tools, upload or replace their logos, and set their public order.</p>
        </div>
        <div className="flex gap-2">
          {items.length > 1 && <button type="button" onClick={saveOrder} disabled={!orderChanged || savingOrder} className="flex items-center gap-2 rounded-xl border border-indigo-500/30 px-4 py-2.5 text-sm text-indigo-200 hover:bg-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-40"><Save className="h-4 w-4" />{savingOrder ? 'Saving...' : 'Save Order'}</button>}
          <button type="button" onClick={() => openForm()} className="flex items-center gap-2 rounded-xl bg-indigo-500/15 px-4 py-2.5 text-sm text-indigo-100 hover:bg-indigo-500/25"><Plus className="h-4 w-4" /> Add Tool</button>
        </div>
      </div>

      {message && <p role="status" className="text-sm text-indigo-300">{message}</p>}

      {loading ? <p className="text-sm text-gray-500">Loading tools...</p> : items.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center text-sm text-gray-400">No tools yet. Add the first one above.</div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <article key={item.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-black/20 p-2">
                {item.logo_url ? <img src={item.logo_url} alt={`${item.name} logo`} className="max-h-full max-w-full object-contain" /> : <ImageIcon className="h-6 w-6 text-gray-600" />}
              </div>
              <div className="min-w-0 flex-1"><h2 className="truncate text-sm font-semibold text-white">{item.name}</h2><p className="truncate text-xs text-gray-500">{item.logo_url || 'No logo set'}</p></div>
              <div className="flex shrink-0 flex-col gap-1">
                <button type="button" onClick={() => moveItem(index, -1)} disabled={index === 0} aria-label={`Move ${item.name} up`} className="rounded-lg border border-white/10 p-1.5 text-gray-400 hover:text-white disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => moveItem(index, 1)} disabled={index === items.length - 1} aria-label={`Move ${item.name} down`} className="rounded-lg border border-white/10 p-1.5 text-gray-400 hover:text-white disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
              </div>
              <div className="flex shrink-0 flex-col gap-1">
                <button type="button" onClick={() => openForm(item)} aria-label={`Edit ${item.name}`} className="rounded-lg border border-indigo-500/20 p-1.5 text-indigo-300 hover:bg-indigo-500/10"><Pencil className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => deleteItem(item)} aria-label={`Delete ${item.name}`} className="rounded-lg border border-red-500/20 p-1.5 text-red-300 hover:bg-red-500/10"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </article>
          ))}
        </div>
      )}

      {editorOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <button type="button" aria-label="Close editor" onClick={resetForm} className="absolute inset-0 bg-black/70" />
        <form onSubmit={saveItem} className="relative w-full max-w-lg space-y-4 rounded-2xl border border-white/10 bg-[#0a0a1a] p-5 shadow-2xl sm:p-6">
          <div className="flex items-center justify-between"><h2 className="text-lg font-semibold text-white">{editing ? 'Edit Tool' : 'Add Tool'}</h2><button type="button" onClick={resetForm} className="rounded-lg p-1 text-gray-400 hover:text-white"><X className="h-5 w-5" /></button></div>
          <label className="block space-y-1.5"><span className="text-xs uppercase tracking-wide text-indigo-300/70">Tool name</span><input className={inputClass} value={name} onChange={event => setName(event.target.value)} placeholder="e.g. Python" required /></label>
          <label className="block space-y-1.5"><span className="text-xs uppercase tracking-wide text-indigo-300/70">Logo image URL or site path</span><input className={inputClass} value={logoUrl} onChange={event => { setLogoUrl(event.target.value); setLogoFile(null); setPreviewUrl(event.target.value) }} placeholder="https://... or /python.svg" /></label>
          <div className="space-y-2"><span className="block text-xs uppercase tracking-wide text-indigo-300/70">Or upload a logo from this device</span><label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/15 p-3 hover:border-indigo-400/40"><div className="flex h-14 w-14 items-center justify-center rounded-lg bg-white/5">{previewUrl ? <img src={previewUrl} alt="Logo preview" className="max-h-full max-w-full object-contain" /> : <ImageIcon className="h-5 w-5 text-gray-500" />}</div><span className="text-sm text-gray-300">{logoFile?.name || 'Choose an SVG, PNG, JPG, or WEBP logo'}</span><Upload className="ml-auto h-4 w-4 text-indigo-300" /><input type="file" accept="image/svg+xml,image/png,image/jpeg,image/webp" onChange={event => chooseLogo(event.target.files?.[0])} className="hidden" /></label></div>
          {message && <p role="alert" className="text-sm text-rose-300">{message}</p>}
          <div className="flex justify-end gap-2"><button type="button" onClick={resetForm} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-gray-300">Cancel</button><button type="submit" disabled={saving} className="flex items-center gap-2 rounded-xl bg-indigo-500/20 px-4 py-2 text-sm text-indigo-100 disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Saving...' : 'Save Tool'}</button></div>
        </form>
      </div>}
    </div>
  )
}
