import { Link, NavLink, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/alunos" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-brand-600 text-white grid place-items-center font-bold">
              A
            </div>
            <span className="font-semibold text-slate-800 text-lg">
              Portal de Alunos
            </span>
          </Link>

          <nav className="flex items-center gap-1">
            <NavLink
              to="/alunos"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`
              }
              end
            >
              Alunos
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 text-xs text-slate-500">
          Portal de Gestão de Alunos &middot; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
};

export default Layout;
