'use client'

import { useRouter } from 'next/navigation'
import Header from '@/components/Header'
import { getStudentByMatricule, getGradesByStudent, calculateAverage } from '@/lib/mockData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function ProgressPage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const allGrades = getGradesByStudent(student.id)
  
  // Calculate averages by trimester
  const progressData = [1, 2, 3].map(trimester => {
    const trimesterGrades = allGrades.filter(g => g.trimester === trimester)
    const average = trimesterGrades.length > 0 ? calculateAverage(trimesterGrades) : null
    return {
      trimester: `Trimestre ${trimester}`,
      moyenne: average ? parseFloat(average.toFixed(2)) : null,
    }
  }).filter(d => d.moyenne !== null)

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Progression</h1>
          <p className="text-textGray">
            Évolution des résultats de {student.firstName} {student.lastName}
          </p>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Évolution des moyennes</h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="trimester" />
                <YAxis domain={[0, 20]} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="moyenne" 
                  stroke="#1E40AF" 
                  strokeWidth={3}
                  dot={{ fill: '#1E40AF', r: 6 }}
                  name="Moyenne générale"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Statistics */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {progressData.map((data, index) => (
              <div key={index} className="bg-primary-light p-4 rounded-lg">
                <p className="text-sm text-textGray mb-1">{data.trimester}</p>
                <p className="text-2xl font-bold text-primary">{data.moyenne}/20</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
