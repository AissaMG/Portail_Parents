'use client'

import { useMemo, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockAttendances as initialMockAttendances, type MockAttendance, type AttendanceStatus } from '@/lib/mockData'

export default function AdminAttendancePage() {
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedStatus, setSelectedStatus] = useState<'' | AttendanceStatus>('')

  // Local state pour CRUD mock
  const [attendances, setAttendances] = useState<MockAttendance[]>([...initialMockAttendances])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editing, setEditing] = useState<MockAttendance | null>(null)

  const classes = useMemo(() => {
    const set = new Set<string>()
    mockStudents.forEach((s) => set.add(s.class))
    return Array.from(set).sort()
  }, [])

  const studentsForClass = useMemo(() => {
    return selectedClass ? mockStudents.filter(s => s.class === selectedClass) : mockStudents
  }, [selectedClass])

  const items = useMemo(() => {
    const dateFiltered = attendances.filter(a => a.date.split('T')[0] === selectedDate)
    const statusFiltered = selectedStatus ? dateFiltered.filter(a => a.status === selectedStatus) : dateFiltered
    const classFiltered = selectedClass ? statusFiltered.filter(a => {
      const student = mockStudents.find(s => s.id === a.studentId)
      return student?.class === selectedClass
    }) : statusFiltered
    return classFiltered
  }, [selectedClass, selectedDate, selectedStatus, attendances])

  function openCreate() {
    setEditing({ id: '', studentId: '', date: selectedDate, status: 'PRESENT', reason: '' })
    setIsModalOpen(true)
  }
  function openEdit(a: MockAttendance) {
    setEditing({ ...a })
    setIsModalOpen(true)
  }
  function onDelete(id: string) {
    if (confirm('Supprimer cette présence ?')) {
      setAttendances(prev => prev.filter(a => a.id !== id))
    }
  }
  function onSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editing) return
    if (!editing.studentId) {
      alert('Élève requis')
      return
    }
    setAttendances(prev => {
      if (editing.id) {
        return prev.map(a => a.id === editing.id ? { ...editing } : a)
      }
      const newItem: MockAttendance = { ...editing, id: `att${Math.random().toString(36).slice(2,7)}` }
      return [newItem, ...prev]
    })
    setIsModalOpen(false)
    setEditing(null)
  }

  // Saisie rapide par classe
  function handleQuickMark(studentId: string, status: AttendanceStatus) {
    const existing = attendances.find(a => a.studentId === studentId && a.date.split('T')[0] === selectedDate)
    if (existing) {
      setAttendances(prev => prev.map(a => a.id === existing.id ? { ...a, status } : a))
    } else {
      const newItem: MockAttendance = { 
        id: `att${Math.random().toString(36).slice(2,7)}`, 
        studentId, 
        date: new Date(selectedDate).toISOString(), 
        status 
      }
      setAttendances(prev => [newItem, ...prev])
    }
  }

  return (
    <AdminLayout>
      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Présence</h1>
            <p className="text-textGray">Saisie rapide par classe et suivi des absences</p>
          </div>
          <button className="btn-primary" onClick={openCreate}>➕ Ajouter une présence</button>
        </div>

        <div className="card">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Classe</label>
              <select value={selectedClass} onChange={(e)=>setSelectedClass(e.target.value)} className="input-field">
                <option value="">Toutes</option>
                {classes.map((c)=> (<option key={c} value={c}>{c}</option>))}
              </select>
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input type="date" value={selectedDate} onChange={(e)=>setSelectedDate(e.target.value)} className="input-field" />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select value={selectedStatus} onChange={(e)=>setSelectedStatus(e.target.value as any)} className="input-field">
                <option value="">Tous</option>
                <option value="PRESENT">Présent</option>
                <option value="ABSENT">Absent</option>
                <option value="RETARD">Retard</option>
              </select>
            </div>
            <div className="md:col-span-1 flex items-end">
              <div className="text-sm text-textGray">Total: <strong>{items.length}</strong></div>
            </div>
          </div>
        </div>

        {selectedClass && (
          <div className="card">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Saisie rapide - {selectedClass}</h2>
            <div className="space-y-2">
              {studentsForClass.map((student)=>{
                const att = attendances.find(a => a.studentId === student.id && a.date.split('T')[0] === selectedDate)
                return (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-900">{student.firstName} {student.lastName}</div>
                    <div className="flex gap-2">
                      <button 
                        onClick={()=>handleQuickMark(student.id, 'PRESENT')} 
                        className={`px-3 py-1 rounded font-semibold text-sm ${att?.status === 'PRESENT' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                      >
                        ✅ Présent
                      </button>
                      <button 
                        onClick={()=>handleQuickMark(student.id, 'RETARD')} 
                        className={`px-3 py-1 rounded font-semibold text-sm ${att?.status === 'RETARD' ? 'bg-amber-500 text-white' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'}`}
                      >
                        ⏰ Retard
                      </button>
                      <button 
                        onClick={()=>handleQuickMark(student.id, 'ABSENT')} 
                        className={`px-3 py-1 rounded font-semibold text-sm ${att?.status === 'ABSENT' ? 'bg-red-500 text-white' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}
                      >
                        ❌ Absent
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Historique</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Élève</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Raison</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {items.length === 0 ? (
                  <tr><td colSpan={6} className="px-6 py-6 text-center text-gray-500">Aucune présence</td></tr>
                ) : items.map((a)=>{
                  const student = mockStudents.find(s => s.id === a.studentId)
                  const tagCls = a.status === 'PRESENT' ? 'bg-green-100 text-green-700' : a.status === 'RETARD' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                  return (
                    <tr key={a.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{student ? `${student.firstName} ${student.lastName}` : 'Inconnu'}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student?.class}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{new Date(a.date).toLocaleDateString('fr-FR')}</td>
                      <td className="px-6 py-4 text-sm"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{a.status}</span></td>
                      <td className="px-6 py-4 text-sm text-gray-600 italic">{a.reason || '-'}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200" onClick={()=>openEdit(a)}>✏️</button>
                          <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200" onClick={()=>onDelete(a.id)}>🗑️</button>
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
              <h3 className="text-xl font-bold text-gray-900">{editing.id ? 'Modifier' : 'Ajouter'} présence</h3>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Élève</label>
                <select value={editing.studentId} onChange={(e)=>setEditing(prev => prev ? { ...prev, studentId: e.target.value } : prev)} className="input-field" required>
                  <option value="">Sélectionner...</option>
                  {mockStudents.map((s)=> (<option key={s.id} value={s.id}>{s.firstName} {s.lastName} - {s.class}</option>))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={editing.date.split('T')[0]} onChange={(e)=>setEditing(prev => prev ? { ...prev, date: new Date(e.target.value).toISOString() } : prev)} className="input-field" required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
                <select value={editing.status} onChange={(e)=>setEditing(prev => prev ? { ...prev, status: e.target.value as AttendanceStatus } : prev)} className="input-field">
                  <option value="PRESENT">Présent</option>
                  <option value="RETARD">Retard</option>
                  <option value="ABSENT">Absent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Raison (optionnel)</label>
                <input value={editing.reason || ''} onChange={(e)=>setEditing(prev => prev ? { ...prev, reason: e.target.value } : prev)} className="input-field" />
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
