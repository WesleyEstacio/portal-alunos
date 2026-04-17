import { Link, Outlet } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.73.5.78 5.45.78 11.72c0 4.93 3.2 9.11 7.64 10.59.56.1.77-.24.77-.54 0-.27-.01-1.15-.02-2.08-3.11.68-3.77-1.33-3.77-1.33-.51-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.94.1-.73.39-1.22.71-1.5-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.43-2.22 1.14-3-.11-.28-.5-1.41.11-2.95 0 0 .94-.3 3.07 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.22 2.67.11 2.95.71.78 1.14 1.78 1.14 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.04.76 2.1 0 1.52-.01 2.75-.01 3.12 0 .3.2.65.78.54 4.44-1.48 7.63-5.66 7.63-10.59C23.22 5.45 18.27.5 12 .5z" />
  </svg>
);

const Layout = () => {
  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/alunos"
            className="group inline-flex items-center gap-2"
          >
            <GraduationCap
              size={22}
              strokeWidth={2.2}
              className="text-brand-600 transition-transform group-hover:-rotate-6"
            />
            <span className="font-semibold text-slate-800 text-lg tracking-tight">
              Portal<span className="text-brand-600">.</span>Alunos
            </span>
          </Link>

          <a
            href="https://github.com/WesleyEstacio/portal-alunos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-colors"
            aria-label="Abrir repositório no GitHub"
          >
            <GithubIcon size={16} />
            <span className="hidden sm:inline">Repositório</span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-slate-500">
          <span>
            Portal de Gestão de Alunos &middot; {new Date().getFullYear()}
          </span>
          <span>
            Created by{' '}
            <a
              href="https://github.com/WesleyEstacio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 hover:text-brand-700 transition-colors"
            >
              Wesley Estácio
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
