'use client'

import { useMemo, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockPayments as initialMockPayments, type MockPayment, type PaymentStatus } from '@/lib/mockData'

export default function AdminFinancePage() {
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<'' | PaymentStatus>('')
  const [search, setSearch] = useState('')

  // Local state pour CRUD mock
  const [payments, setPayments] = useState<MockPayment[]>([...initialMockPayments])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<MockPayment | null>(null)

  const items = useMemo(() => {
    const studentFiltered = selectedStudent ? payments.filter(p => p.studentId === selectedStudent) : payments
    const statusFiltered = selectedStatus ? studentFiltered.filter(p => p.status === selectedStatus) : studentFiltered
    return statusFiltered.filter(p => {
      const student = mockStudents.find(s => s.id === p.studentId)
      const studentName = student ? `${student.firstName} ${student.lastName}` : ''
      return [studentName, p.description].some(v => v.toLowerCase().includes(search.toLowerCase()))
    }).sort((a,b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime())
  }, [selectedStudent, selectedStatus, search, payments])

  const stats = useMemo(() => {
    const total = payments.reduce((sum, p) => sum + p.amount, 0)
    const paid = payments.filter(p => p.status === 'PAID').reduce((sum, p) => sum + p.amount, 0)
    const pending = payments.filter(p => p.status === 'PENDING').reduce((sum, p) => sum + p.amount, 0)
    const overdue = payments.filter(p => p.status === 'OVERDUE').reduce((sum, p) => sum + p.amount, 0)
    return { total, paid, pending, overdue }
  }, [payments])

  function openCreate() {
    setEditing({ id: '', studentId: '', amount: 0, dueDate: new Date().toISOString(), status: 'PENDING', description: '' })
    setIsModalOpen(true)
  }
  function openEdit(p: MockPayment) {
    setEditing({ ...p })
    setIsModalOpen(true)
  }
  function onDelete(id: string) {
    if (confirm('Supprimer ce paiement ?')) {
      setPayments(prev => prev.filter(p => p.id !== id))
    }
  }
  function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    if (!editing.studentId || !editing.description.trim() || editing.amount <= 0) {
      alert('Élève, description et montant sont requis')
      return
    }
    setPayments(prev => {
      if (editing.id) {
        return prev.map(p => p.id === editing.id ? { ...editing } : p)
      }
      const newItem: MockPayment = { ...editing, id: `pay${Math.random().toString(36).slice(2,7)}` }
      return [newItem, ...prev]
    })
    setIsModalOpen(false)
    setEditing(null)
  }

  function markAsPaid(id: string) {
    setPayments(prev => prev.map(p => p.id === id ? { ...p, status: 'PAID' as PaymentStatus, paidDate: new Date().toISOString() } : p))
  }

  return (
    <AdminLayout>
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Finances</h1>
            <p className="text-textGray">Suivi des paiements et impayés</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>➕ Ajouter un paiement</button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-blue-500">
            <div className="text-sm text-gray-500 mb-1">Total</div>
            <div className="text-2xl font-bold text-blue-600">{stats.total.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-green-500">
            <div className="text-sm text-gray-500 mb-1">Payé</div>
            <div className="text-2xl font-bold text-green-600">{stats.paid.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-amber-500">
            <div className="text-sm text-gray-500 mb-1">En attente</div>
            <div className="text-2xl font-bold text-amber-600">{stats.pending.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-red-500">
            <div className="text-sm text-gray-500 mb-1">En retard</div>
            <div className="text-2xl font-bold text-red-600">{stats.overdue.toLocaleString()} FCFA</div>
          </div>
        </div>

        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Élève</label>
              <select value={selectedStudent} onChange={(e)=>setSelectedStudent(e.target.value)} className="input-field">
                <option value="">Tous</option>
                {mockStudents.map((s)=> (<option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>))}
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select value={selectedStatus} onChange={(e)=>setSelectedStatus(e.target.value as any)} className="input-field">
                <option value="">Tous</option>
                <option value="PAID">Payé</option>
                <option value="PENDING">En attente</option>
                <option value="OVERDUE">En retard</option>
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Recherche</label>
              <input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Nom, description..." className="input-field" />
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Élève</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Échéance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-6 text-center text-gray-500">Aucun paiement</td></tr>
                ) : items.map((p)=>{
                  const student = mockStudents.find(s => s.id === p.studentId)
                  const tagCls = p.status === 'PAID' ? 'bg-green-100 text-green-700' : p.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  return (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{student ? `${student.firstName} ${student.lastName}` : 'Inconnu'}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{p.description}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">{p.amount.toLocaleString()} FCFA</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{new Date(p.dueDate).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4 text-sm"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{p.status}</span></td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          {p.status !== 'PAID' && <button className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200" onClick={()=>markAsPaid(p.id)}>✓ Marquer payé</button>}
                          <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200" onClick={()=>openEdit(p)}>✏️</button>
                          <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200" onClick={()=>onDelete(p.id)}>🗑️</button>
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
            <form onSubmit={onSave} className="relative z-10 bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900">{editing.id ? 'Modifier' : 'Ajouter'} paiement</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Élève</label>
                <select value={editing.studentId} onChange={(e)=>setEditing(prev => prev ? { ...prev, studentId: e.target.value } : prev)} className="input-field" required>
                  <option value="">Sélectionner...</option>
                  {mockStudents.map((s)=> (<option key={s.id} value={s.id}>{s.firstName} {s.lastName} - {s.class}</option>))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <input value={editing.description} onChange={(e)=>setEditing(prev => prev ? { ...prev, description: e.target.value } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Montant (FCFA)</label>
                <input type="number" value={editing.amount} onChange={(e)=>setEditing(prev => prev ? { ...prev, amount: parseInt(e.target.value) || 0 } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date d'échéance</label>
                <input type="date" value={editing.dueDate.split('T')[0]} onChange={(e)=>setEditing(prev => prev ? { ...prev, dueDate: new Date(e.target.value).toISOString() } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select value={editing.status} onChange={(e)=>setEditing(prev => prev ? { ...prev, status: e.target.value as PaymentStatus } : prev)} className="input-field">
                  <option value="PENDING">En attente</option>
                  <option value="PAID">Payé</option>
                  <option value="OVERDUE">En retard</option>
                </select>
              </div>

              {editing.status === 'PAID' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date de paiement</label>
                  <input type="date" value={editing.paidDate?.split('T')[0] || ''} onChange={(e)=>setEditing(prev => prev ? { ...prev, paidDate: new Date(e.target.value).toISOString() } : prev)} className="input-field" />
                </div>
              )}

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
