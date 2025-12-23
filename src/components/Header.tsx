export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">🎓</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">Portail Parents</h1>
          </div>
        </div>
      </div>
    </header>
  )
}
