'use client'

import ParentHeader from '@/components/ParentHeader'
import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getPaymentsByStudent, getStudentFinancialStatus } from '@/lib/mockData'

export default function StudentFinancePage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const items = getPaymentsByStudent(student.id)
  const financialStatus = getStudentFinancialStatus(student.id)

  const summary = {
    total: items.reduce((sum, p) => sum + p.amount, 0),
    paid: items.filter(p => p.status === 'PAID').reduce((sum, p) => sum + p.amount, 0),
    pending: items.filter(p => p.status === 'PENDING').reduce((sum, p) => sum + p.amount, 0),
    overdue: items.filter(p => p.status === 'OVERDUE').reduce((sum, p) => sum + p.amount, 0),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-white to-blue-50">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">Portail Parents</span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => router.push(`/student/${matricule}`)} className="text-gray-600 hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="h-20"></div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="mb-6">
          <button onClick={() => router.push(`/student/${matricule}`)} className="text-primary hover:text-primary-dark flex items-center gap-2 font-medium">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Retour
          </button>
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Situation Financière</h1>
          <p className="text-sm sm:text-base text-gray-600">Classe {student.class} — {student.firstName} {student.lastName}</p>
        </div>

        {/* Statut Alert */}
        {financialStatus === 'OVERDUE' && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold text-red-900">Paiement en retard</p>
                <p className="text-sm text-red-700">Veuillez régulariser votre situation pour maintenir l'accès complet.</p>
              </div>
            </div>
          </div>
        )}

        {financialStatus === 'OK' && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div>
                <p className="font-semibold text-green-900">Situation à jour</p>
                <p className="text-sm text-green-700">Aucun retard de paiement.</p>
              </div>
            </div>
          </div>
        )}

        {/* Résumé */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-blue-500">
            <div className="text-sm text-gray-500 mb-1">Total</div>
            <div className="text-2xl font-bold text-primary">{summary.total.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-green-500">
            <div className="text-sm text-gray-500 mb-1">Payé</div>
            <div className="text-2xl font-bold text-green-600">{summary.paid.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-amber-500">
            <div className="text-sm text-gray-500 mb-1">En attente</div>
            <div className="text-2xl font-bold text-amber-600">{summary.pending.toLocaleString()} FCFA</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-red-500">
            <div className="text-sm text-gray-500 mb-1">En retard</div>
            <div className="text-2xl font-bold text-red-600">{summary.overdue.toLocaleString()} FCFA</div>
          </div>
        </div>

        {/* Historique */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Historique des paiements</h2>
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-500">Aucun paiement enregistré</div>
          ) : (
            <div className="space-y-3">
              {items.map((p)=>{
                const tagCls = p.status === 'PAID' ? 'bg-green-100 text-green-700' : p.status === 'PENDING' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                const icon = p.status === 'PAID' ? '✅' : p.status === 'PENDING' ? '⏳' : '❌'
                const label = p.status === 'PAID' ? 'Payé' : p.status === 'PENDING' ? 'En attente' : 'En retard'
                return (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="text-3xl">{icon}</div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{p.description}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          Échéance: {new Date(p.dueDate).toLocaleDateString('fr-FR')}
                          {p.paidDate && ` • Payé le ${new Date(p.paidDate).toLocaleDateString('fr-FR')}`}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{p.amount.toLocaleString()} FCFA</div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${tagCls} mt-1`}>{label}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {summary.overdue > 0 && (
          <div className="mt-6 bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Informations de paiement</h3>
            <p className="text-sm text-gray-600">Pour régulariser votre situation, veuillez contacter l'administration de l'école.</p>
          </div>
        )}
      </main>
    </div>
  )
}
