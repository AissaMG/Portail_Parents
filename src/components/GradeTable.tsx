interface Grade {
  id: string
  subject: string
  grade: number
  trimester: number
}

interface GradeTableProps {
  grades: Grade[]
}

function getGradeColor(grade: number): string {
  if (grade >= 14) return 'text-success bg-green-50'
  if (grade >= 10) return 'text-orange-600 bg-orange-50'
  return 'text-danger bg-red-50'
}

export default function GradeTable({ grades }: GradeTableProps) {
  return (
    <div className="card">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Matière</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Note</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Trimestre</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((grade) => (
              <tr key={grade.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-3 px-4 text-gray-900">{grade.subject}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-block px-3 py-1 rounded-full font-semibold ${getGradeColor(grade.grade)}`}>
                    {grade.grade.toFixed(2)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center text-textGray">
                  Trimestre {grade.trimester}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
