import Link from 'next/link'

interface ActionCardProps {
  icon: string
  title: string
  href: string
  description?: string
}

export default function ActionCard({ icon, title, href, description }: ActionCardProps) {
  return (
    <Link href={href}>
      <div className="card hover:shadow-lg transition-shadow duration-200 cursor-pointer h-full">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="text-5xl">{icon}</div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {description && (
            <p className="text-sm text-textGray">{description}</p>
          )}
        </div>
      </div>
    </Link>
  )
}
