import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Pencil, Trash2, UserPlus } from 'lucide-react';
import CourseBadge from '../CourseBadge/CourseBadge';
import type { Student } from '../../types/student';

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

const StudentList = ({ students, onEdit, onDelete }: StudentListProps) => {
  if (students.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="card p-10 text-center"
      >
        <div className="mx-auto w-12 h-12 rounded-full bg-brand-50 text-brand-600 grid place-items-center">
          <UserPlus size={24} />
        </div>
        <h3 className="mt-4 text-base font-semibold text-slate-800">
          Nenhum aluno cadastrado
        </h3>
        <p className="text-sm text-slate-500 mt-1">
          Clique em "Novo aluno" para adicionar o primeiro registro.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 table-fixed">
          <thead className="bg-slate-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-6 py-3 w-[22%]">Nome</th>
              <th className="px-6 py-3 w-[28%]">E-mail</th>
              <th className="px-6 py-3 w-[8%]">Idade</th>
              <th className="px-6 py-3 w-[20%]">Curso</th>
              <th className="px-6 py-3 w-[22%]">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <AnimatePresence initial={false}>
              {students.map((student) => (
                <motion.tr
                  key={student.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-brand-100 text-brand-700 grid place-items-center text-sm font-semibold shrink-0">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <span
                        className="font-medium text-slate-800 truncate"
                        title={student.name}
                      >
                        {student.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div
                      className="flex items-center gap-2 min-w-0"
                      title={student.email}
                    >
                      <Mail size={14} className="text-slate-400 shrink-0" />
                      <span className="truncate">{student.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {student.age}
                  </td>
                  <td className="px-6 py-4">
                    <CourseBadge course={student.course} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 whitespace-nowrap">
                      <button
                        type="button"
                        className="btn-ghost text-brand-700 hover:bg-brand-50"
                        onClick={() => onEdit(student)}
                        aria-label={`Editar ${student.name}`}
                      >
                        <Pencil size={14} />
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn-ghost text-red-600 hover:bg-red-50"
                        onClick={() => onDelete(student)}
                        aria-label={`Deletar ${student.name}`}
                      >
                        <Trash2 size={14} />
                        Deletar
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <ul className="md:hidden divide-y divide-slate-100">
        <AnimatePresence initial={false}>
          {students.map((student) => (
            <motion.li
              key={student.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-700 grid place-items-center font-semibold">
                  {student.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 truncate">
                    {student.name}
                  </p>
                  <p className="text-sm text-slate-500 truncate inline-flex items-center gap-1.5">
                    <Mail size={12} className="text-slate-400" />
                    {student.email}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span>
                      <strong className="text-slate-700">Idade:</strong>{' '}
                      {student.age}
                    </span>
                    <CourseBadge course={student.course} />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => onEdit(student)}
                >
                  <Pencil size={14} />
                  Editar
                </button>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => onDelete(student)}
                >
                  <Trash2 size={14} />
                  Deletar
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};

export default StudentList;
