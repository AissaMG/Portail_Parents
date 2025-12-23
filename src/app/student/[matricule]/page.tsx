'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import StudentCard from '@/components/StudentCard'
import ActionCard from '@/components/ActionCard'
import { getStudentByMatricule } from '@/lib/mockData'

export default function StudentProfile({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="container-custom py-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Élève non trouvé</h1>
            <p className="text-textGray mb-6">Le numéro de matricule "{matricule}" n'existe pas.</p>
            <button 
              onClick={() => router.push('/')}
              className="btn-primary"
            >
              Retour à l'accueil
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container-custom py-8">
        <div className="mb-6">
          <button 
            onClick={() => router.push('/')}
            className="text-primary hover:text-blue-800 flex items-center gap-2"
          >
            <span>←</span> Retour
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Student Info */}
          <div className="lg:col-span-1">
            <StudentCard student={student} />
          </div>

          {/* Right Column - Action Cards */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Espace élève</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ActionCard
                icon="📊"
                title="Notes"
                description="Consulter toutes les notes"
                href={`/student/${matricule}/grades`}
              />
              <ActionCard
                icon="📈"
                title="Progression"
                description="Voir l'évolution"
                href={`/student/${matricule}/progress`}
              />
              <ActionCard
                icon="📄"
                title="Bulletins"
                description="Télécharger les bulletins"
                href={`/student/${matricule}/reports`}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
