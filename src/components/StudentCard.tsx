interface StudentCardProps {
  student: {
    firstName: string
    lastName: string
    class: string
    schoolYear: string
    photoUrl?: string
  }
}

export default function StudentCard({ student }: StudentCardProps) {
  return (
    <div className="card">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
          {student.firstName[0]}{student.lastName[0]}
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">
            {student.firstName} {student.lastName}
          </h2>
          <p className="text-textGray mt-1">{student.class}</p>
          <p className="text-sm text-textGray mt-1">{student.schoolYear}</p>
        </div>
      </div>
    </div>
  )
}
