'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import { getStudentByMatricule, getReportCardsByStudent } from '@/lib/mockData'

export default function ReportsPage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const reportCards = getReportCardsByStudent(student.id)

  const handleView = (trimester: number) => {
    alert(`Affichage du bulletin du trimestre ${trimester}`)
  }

  const handleDownload = (trimester: number) => {
    alert(`Téléchargement du bulletin du trimestre ${trimester}`)
  }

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bulletins scolaires</h1>
          <p className="text-textGray">
            {student.firstName} {student.lastName} - {student.class}
          </p>
        </div>

        <div className="space-y-4">
          {reportCards.map((report) => (
            <div key={report.id} className="card">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Trimestre {report.trimester}
                  </h3>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-2xl font-bold text-primary">
                      {report.average.toFixed(2)}/20
                    </span>
                    <span className="text-textGray">Moyenne générale</span>
                  </div>
                  {report.observations && (
                    <p className="text-sm text-textGray bg-gray-50 p-3 rounded-lg">
                      <strong>Observations:</strong> {report.observations}
                    </p>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleView(report.trimester)}
                    className="px-4 py-2 bg-primary-light text-primary rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center gap-2"
                  >
                    <span>👁️</span> Voir
                  </button>
                  <button
                    onClick={() => handleDownload(report.trimester)}
                    className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-800 transition-colors flex items-center gap-2"
                  >
                    <span>⬇️</span> Télécharger PDF
                  </button>
                </div>
              </div>
            </div>
          ))}

          {reportCards.length === 0 && (
            <div className="card text-center py-12">
              <p className="text-textGray">Aucun bulletin disponible pour le moment</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
