import type { Student } from '../../types/student';

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

const StudentList = ({ students, onEdit, onDelete }: StudentListProps) => {
  if (students.length === 0) {
    return (
      <div className="card p-10 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-brand-50 text-brand-600 grid place-items-center text-xl font-bold">
          0
        </div>
        <h3 className="mt-4 text-base font-semibold text-slate-800">
          Nenhum aluno cadastrado
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Clique em "Novo aluno" para adicionar o primeiro registro.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3">Nome</th>
              <th className="px-6 py-3">E-mail</th>
              <th className="px-6 py-3">Idade</th>
              <th className="px-6 py-3">Curso</th>
              <th className="px-6 py-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center text-sm font-semibold">
                      {student.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-medium text-slate-800">
                      {student.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {student.email}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {student.age}
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {student.course}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      className="btn-ghost text-brand-700 hover:bg-brand-50"
                      onClick={() => onEdit(student)}
                      aria-label={`Editar ${student.name}`}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn-ghost text-red-600 hover:bg-red-50"
                      onClick={() => onDelete(student)}
                      aria-label={`Deletar ${student.name}`}
                    >
                      Deletar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="md:hidden divide-y divide-slate-100">
        {students.map((student) => (
          <li key={student.id} className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
                {student.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-800 truncate">
                  {student.name}
                </p>
                <p className="text-sm text-slate-500 truncate">
                  {student.email}
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>
                    <strong className="text-slate-700">Idade:</strong>{' '}
                    {student.age}
                  </span>
                  <span>
                    <strong className="text-slate-700">Curso:</strong>{' '}
                    {student.course}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onEdit(student)}
              >
                Editar
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={() => onDelete(student)}
              >
                Deletar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
