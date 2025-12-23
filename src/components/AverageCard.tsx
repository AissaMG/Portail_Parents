interface AverageCardProps {
  average: number
  label?: string
}

export default function AverageCard({ average, label = "Moyenne générale" }: AverageCardProps) {
  return (
    <div className="card bg-gradient-to-br from-primary to-blue-600 text-white">
      <div className="text-center">
        <p className="text-sm opacity-90 mb-2">{label}</p>
        <p className="text-5xl font-bold">{average.toFixed(2)}</p>
        <p className="text-sm opacity-75 mt-2">/ 20</p>
      </div>
    </div>
  )
}
