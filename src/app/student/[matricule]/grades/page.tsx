'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import GradeTable from '@/components/GradeTable'
import AverageCard from '@/components/AverageCard'
import { getStudentByMatricule, getGradesByStudent, calculateAverage } from '@/lib/mockData'

export default function GradesPage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)
  const [selectedTrimester, setSelectedTrimester] = useState<number | 'all'>('all')

  if (!student) {
    router.push('/')
    return null
  }

  const allGrades = getGradesByStudent(student.id)
  const filteredGrades = selectedTrimester === 'all' 
    ? allGrades 
    : allGrades.filter(g => g.trimester === selectedTrimester)
  
  const average = calculateAverage(filteredGrades)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container-custom py-8">
        <div className="mb-6">
          <button 
            onClick={() => router.push(`/student/${matricule}`)}
            className="text-primary hover:text-blue-800 flex items-center gap-2"
          >
            <span>←</span> Retour au profil
          </button>
        </div>

        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Notes</h1>
          <p className="text-textGray">
            {student.firstName} {student.lastName} - {student.class}
          </p>
        </div>

        {/* Filter by Trimester */}
        <div className="mb-6 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedTrimester('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTrimester === 'all'
                ? 'bg-primary text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Tous les trimestres
          </button>
          {[1, 2, 3].map(t => (
            <button
              key={t}
              onClick={() => setSelectedTrimester(t)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedTrimester === t
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Trimestre {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Grades Table */}
          <div className="lg:col-span-2">
            <GradeTable grades={filteredGrades} />
          </div>

          {/* Average Card */}
          <div className="lg:col-span-1">
            <AverageCard average={average} />
          </div>
        </div>
      </main>
    </div>
  )
}
