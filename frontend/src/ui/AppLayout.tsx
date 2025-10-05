import { Link, NavLink, Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold tracking-tight">Exo-Analytica</Link>
          <nav className="flex items-center gap-4 text-sm">
            <NavLink to="/" className={({isActive}) => isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}>Dashboard</NavLink>
            <NavLink to="/candidates" className={({isActive}) => isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'}>Candidatos</NavLink>
            <a href="https://exoplanetarchive.ipac.caltech.edu/" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-zinc-200">Exoplanet Archive</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}


