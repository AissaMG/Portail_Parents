'use client'

import { useMemo, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockAnnouncements as initialMockAnnouncements, type MockAnnouncement, type AnnouncementType } from '@/lib/mockData'

export default function AdminAnnouncementsPage() {
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedType, setSelectedType] = useState<'' | AnnouncementType>('')
  const [search, setSearch] = useState('')

  // Local state pour CRUD mock
  const [announcements, setAnnouncements] = useState<MockAnnouncement[]>([...initialMockAnnouncements])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<MockAnnouncement | null>(null)

  const classes = useMemo(() => {
    const set = new Set<string>()
    mockStudents.forEach((s) => set.add(s.class))
    return Array.from(set).sort()
  }, [])

  const items = useMemo(() => {
    const base = selectedClass ? announcements.filter(a => !a.class || a.class === selectedClass) : announcements
    const byType = selectedType ? base.filter(a => a.type === selectedType) : base
    return byType.filter(a => [a.title, a.content, a.class || 'toute école'].some(v => v.toLowerCase().includes(search.toLowerCase())))
      .sort((a,b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
  }, [selectedClass, selectedType, search, announcements])

  function openCreate() {
    setEditing({ id: '', type: 'INFO', title: '', content: '', publishedAt: new Date().toISOString() })
    setIsModalOpen(true)
  }
  function openEdit(a: MockAnnouncement) {
    setEditing({ ...a })
    setIsModalOpen(true)
  }
  function onDelete(id: string) {
    if (confirm('Supprimer cette annonce ?')) {
      setAnnouncements(prev => prev.filter(a => a.id !== id))
    }
  }
  function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    if (!editing.title.trim() || !editing.content.trim()) {
      alert('Titre et contenu sont requis')
      return
    }
    setAnnouncements(prev => {
      if (editing.id) {
        return prev.map(a => a.id === editing.id ? { ...editing } : a)
      }
      const newItem: MockAnnouncement = { ...editing, id: `a${Math.random().toString(36).slice(2,7)}`, publishedAt: new Date().toISOString() }
      return [newItem, ...prev]
    })
    setIsModalOpen(false)
    setEditing(null)
  }

  return (
    <AdminLayout>
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Annonces</h1>
            <p className="text-textGray">Publiez des informations et avis aux parents</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>➕ Nouvelle annonce</button>
        </div>

        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Classe</label>
              <select value={selectedClass} onChange={(e)=>setSelectedClass(e.target.value)} className="input-field">
                <option value="">Toutes</option>
                {classes.map((c)=> (<option key={c} value={c}>{c}</option>))}
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select value={selectedType} onChange={(e)=>setSelectedType(e.target.value as any)} className="input-field">
                <option value="">Tous</option>
                <option value="INFO">Info</option>
                <option value="AVIS">Avis</option>
                <option value="EVENT">Événement</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Recherche</label>
              <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Titre, contenu, classe..." className="input-field" />
            </div>
            <div className="md:col-span-1 flex items-end">
              <div className="text-sm text-textGray">Total: <strong>{items.length}</strong></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.length === 0 ? (
            <div className="card p-8 text-center text-gray-500">Aucune annonce</div>
          ) : items.map((a)=>{
            const tagCls = a.type === 'AVIS' ? 'bg-amber-100 text-amber-700' : a.type === 'EVENT' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
            return (
              <div key={a.id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-textGray mb-1">{a.class || 'Toute l\'école'} • {new Date(a.publishedAt).toLocaleString('fr-FR')}</div>
                    <h3 className="text-lg font-bold text-gray-900">{a.title}</h3>
                    <p className="text-gray-700 mt-2 whitespace-pre-line">{a.content}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{a.type}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200" onClick={()=>openEdit(a)}>✏️</button>
                  <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200" onClick={()=>onDelete(a.id)}>🗑️</button>
                </div>
              </div>
            )
          })}
        </div>

        {isModalOpen && editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={()=>{setIsModalOpen(false); setEditing(null)}}></div>
            <form onSubmit={onSave} className="relative z-10 bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">{editing.id ? 'Modifier' : 'Nouvelle'} annonce</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                <select value={editing.type} onChange={(e)=>setEditing(prev => prev ? { ...prev, type: e.target.value as AnnouncementType } : prev)} className="input-field">
                  <option value="INFO">Info</option>
                  <option value="AVIS">Avis</option>
                  <option value="EVENT">Événement</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Classe (optionnel)</label>
                <select value={editing.class || ''} onChange={(e)=>setEditing(prev => prev ? { ...prev, class: e.target.value || undefined } : prev)} className="input-field">
                  <option value="">Toute l'école</option>
                  {classes.map((c)=> (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
                <input value={editing.title} onChange={(e)=>setEditing(prev => prev ? { ...prev, title: e.target.value } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contenu</label>
                <textarea value={editing.content} onChange={(e)=>setEditing(prev => prev ? { ...prev, content: e.target.value } : prev)} className="input-field" rows={5} required />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg" onClick={()=>{setIsModalOpen(false); setEditing(null)}}>Annuler</button>
                <button type="submit" className="btn-primary">{editing.id ? 'Enregistrer' : 'Publier'}</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
