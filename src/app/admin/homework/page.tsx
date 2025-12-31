'use client'

import { useMemo, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockHomeworks as initialMockHomeworks, type MockHomework } from '@/lib/mockData'

export default function AdminHomeworkPage() {
  const [selectedClass, setSelectedClass] = useState('')
  const [search, setSearch] = useState('')

  // Local state pour CRUD mock
  const [homeworks, setHomeworks] = useState<MockHomework[]>([...initialMockHomeworks])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<MockHomework | null>(null)

  const classes = useMemo(() => {
    const set = new Set<string>()
    mockStudents.forEach((s) => set.add(s.class))
    return Array.from(set).sort()
  }, [])

  const items = useMemo(() => {
    const classFiltered = selectedClass ? homeworks.filter(h => h.class === selectedClass) : homeworks
    return classFiltered.filter((h) =>
      [h.title, h.subject, h.class, h.description].some((v) => v.toLowerCase().includes(search.toLowerCase()))
    ).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
  }, [selectedClass, search, homeworks])

  function openCreate() {
    setEditing({ id: '', class: '', subject: '', title: '', description: '', dueDate: new Date().toISOString() })
    setIsModalOpen(true)
  }
  function openEdit(h: MockHomework) {
    setEditing({ ...h })
    setIsModalOpen(true)
  }
  function onDelete(id: string) {
    if (confirm('Supprimer ce devoir ?')) {
      setHomeworks(prev => prev.filter(h => h.id !== id))
    }
  }
  function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    if (!editing.class || !editing.subject.trim() || !editing.title.trim() || !editing.description.trim()) {
      alert('Tous les champs sont requis')
      return
    }
    setHomeworks(prev => {
      if (editing.id) {
        return prev.map(h => h.id === editing.id ? { ...editing } : h)
      }
      const newItem: MockHomework = { ...editing, id: `h${Math.random().toString(36).slice(2,7)}` }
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
            <h1 className="text-3xl font-bold text-gray-900">Devoirs</h1>
            <p className="text-textGray">Création et suivi des devoirs par classe</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>➕ Ajouter un devoir</button>
        </div>

        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Classe</label>
              <select value={selectedClass} onChange={(e)=>setSelectedClass(e.target.value)} className="input-field">
                <option value="">Toutes les classes</option>
                {classes.map((c)=> (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Recherche</label>
              <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Titre, matière, description..." className="input-field" />
            </div>
            <div className="md:col-span-1 flex items-end">
              <div className="text-sm text-textGray">Total: <strong>{items.length}</strong></div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Titre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Échéance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-6 text-center text-gray-500">Aucun devoir</td></tr>
                ) : items.map((h)=>{
                  const due = new Date(h.dueDate)
                  const isOverdue = due.getTime() < new Date().setHours(0,0,0,0)
                  return (
                    <tr key={h.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-700">{h.class}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-medium">{h.subject}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{h.title}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${isOverdue ? 'bg-red-100 text-red-700':'bg-blue-100 text-blue-700'}`}>
                          {due.toLocaleDateString('fr-FR', { weekday:'short', day:'2-digit', month:'short'})}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200" onClick={()=>openEdit(h)}>✏️</button>
                          <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200" onClick={()=>onDelete(h.id)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  )})}
              </tbody>
            </table>
          </div>
        </div>

        {isModalOpen && editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={()=>{setIsModalOpen(false); setEditing(null)}}></div>
            <form onSubmit={onSave} className="relative z-10 bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold text-gray-900">{editing.id ? 'Modifier' : 'Nouveau'} devoir</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Classe</label>
                <select value={editing.class} onChange={(e)=>setEditing(prev => prev ? { ...prev, class: e.target.value } : prev)} className="input-field" required>
                  <option value="">Sélectionner...</option>
                  {classes.map((c)=> (<option key={c} value={c}>{c}</option>))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Matière</label>
                <input value={editing.subject} onChange={(e)=>setEditing(prev => prev ? { ...prev, subject: e.target.value } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
                <input value={editing.title} onChange={(e)=>setEditing(prev => prev ? { ...prev, title: e.target.value } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea value={editing.description} onChange={(e)=>setEditing(prev => prev ? { ...prev, description: e.target.value } : prev)} className="input-field" rows={5} required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
                <input type="date" value={editing.dueDate.split('T')[0]} onChange={(e)=>setEditing(prev => prev ? { ...prev, dueDate: new Date(e.target.value).toISOString() } : prev)} className="input-field" required />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg" onClick={()=>{setIsModalOpen(false); setEditing(null)}}>Annuler</button>
                <button type="submit" className="btn-primary">{editing.id ? 'Enregistrer' : 'Créer'}</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
