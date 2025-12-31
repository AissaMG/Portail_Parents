'use client'

import { useMemo, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockBehaviors as initialMockBehaviors, type MockBehavior, type BehaviorCategory } from '@/lib/mockData'

export default function AdminDisciplinePage() {
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'' | BehaviorCategory>('')
  const [search, setSearch] = useState('')

  // Local state pour CRUD mock
  const [behaviors, setBehaviors] = useState<MockBehavior[]>([...initialMockBehaviors])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<MockBehavior | null>(null)

  const items = useMemo(() => {
    const base = selectedStudent ? behaviors.filter(b => b.studentId === selectedStudent) : behaviors
    const byCat = selectedCategory ? base.filter(b => b.category === selectedCategory) : base
    return byCat.filter(b => {
      const student = mockStudents.find(s => s.id === b.studentId)
      const studentName = student ? `${student.firstName} ${student.lastName}` : ''
      return [studentName, b.comment].some(v => v.toLowerCase().includes(search.toLowerCase()))
    }).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }, [selectedStudent, selectedCategory, search, behaviors])

  function openCreate() {
    setEditing({ id: '', studentId: '', category: 'RAS', date: new Date().toISOString(), comment: '' })
    setIsModalOpen(true)
  }
  function openEdit(b: MockBehavior) {
    setEditing({ ...b })
    setIsModalOpen(true)
  }
  function onDelete(id: string) {
    if (confirm('Supprimer cet événement ?')) {
      setBehaviors(prev => prev.filter(b => b.id !== id))
    }
  }
  function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    if (!editing.studentId || !editing.comment.trim()) {
      alert('Élève et commentaire sont requis')
      return
    }
    setBehaviors(prev => {
      if (editing.id) {
        return prev.map(b => b.id === editing.id ? { ...editing } : b)
      }
      const newItem: MockBehavior = { ...editing, id: `b${Math.random().toString(36).slice(2,7)}`, date: new Date().toISOString() }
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
            <h1 className="text-3xl font-bold text-gray-900">Discipline & Comportement</h1>
            <p className="text-textGray">Suivi du comportement et de la tenue des élèves</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>➕ Ajouter un événement</button>
        </div>

        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Élève</label>
              <select value={selectedStudent} onChange={(e)=>setSelectedStudent(e.target.value)} className="input-field">
                <option value="">Tous</option>
                {mockStudents.map((s)=> (<option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>))}
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
              <select value={selectedCategory} onChange={(e)=>setSelectedCategory(e.target.value as any)} className="input-field">
                <option value="">Toutes</option>
                <option value="TENUE">Tenue</option>
                <option value="DISCIPLINE">Discipline</option>
                <option value="RAS">RAS</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Recherche</label>
              <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Nom, commentaire..." className="input-field" />
            </div>
            <div className="md:col-span-1 flex items-end">
              <div className="text-sm text-textGray">Total: <strong>{items.length}</strong></div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.length === 0 ? (
            <div className="card p-8 text-center text-gray-500">Aucun événement</div>
          ) : items.map((b)=>{
            const student = mockStudents.find(s => s.id === b.studentId)
            const tagCls = b.category === 'DISCIPLINE' ? 'bg-red-100 text-red-700' : b.category === 'TENUE' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
            return (
              <div key={b.id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-textGray mb-1">
                      {student ? `${student.firstName} ${student.lastName} - ${student.class}` : 'Élève inconnu'} • {new Date(b.date).toLocaleDateString('fr-FR')}
                    </div>
                    <p className="text-gray-900 font-medium mt-2">{b.comment}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{b.category}</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200" onClick={()=>openEdit(b)}>✏️</button>
                  <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200" onClick={()=>onDelete(b.id)}>🗑️</button>
                </div>
              </div>
            )
          })}
        </div>

        {isModalOpen && editing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/50" onClick={()=>{setIsModalOpen(false); setEditing(null)}}></div>
            <form onSubmit={onSave} className="relative z-10 bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">{editing.id ? 'Modifier' : 'Ajouter'} événement</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Élève</label>
                <select value={editing.studentId} onChange={(e)=>setEditing(prev => prev ? { ...prev, studentId: e.target.value } : prev)} className="input-field" required>
                  <option value="">Sélectionner...</option>
                  {mockStudents.map((s)=> (<option key={s.id} value={s.id}>{s.firstName} {s.lastName} - {s.class}</option>))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
                <select value={editing.category} onChange={(e)=>setEditing(prev => prev ? { ...prev, category: e.target.value as BehaviorCategory } : prev)} className="input-field">
                  <option value="TENUE">Tenue</option>
                  <option value="DISCIPLINE">Discipline</option>
                  <option value="RAS">RAS (Rien à signaler)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={editing.date.split('T')[0]} onChange={(e)=>setEditing(prev => prev ? { ...prev, date: new Date(e.target.value).toISOString() } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Commentaire</label>
                <textarea value={editing.comment} onChange={(e)=>setEditing(prev => prev ? { ...prev, comment: e.target.value } : prev)} className="input-field" rows={4} required />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg" onClick={()=>{setIsModalOpen(false); setEditing(null)}}>Annuler</button>
                <button type="submit" className="btn-primary">{editing.id ? 'Enregistrer' : 'Ajouter'}</button>
              </div>
            </form>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
