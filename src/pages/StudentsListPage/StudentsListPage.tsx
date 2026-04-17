import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Plus, Search } from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import StudentList from '../../components/StudentList/StudentList';
import StudentListSkeleton from '../../components/StudentListSkeleton/StudentListSkeleton';
import StudentsStats from '../../components/StudentsStats/StudentsStats';
import Pagination from '../../components/Pagination/Pagination';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import { deleteStudent, getAllStudents } from '../../services/studentsService';
import type { Student } from '../../types/student';

const PAGE_SIZE = 10;

const StudentsListPage = () => {
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadStudents = async () => {
    try {
      setIsLoading(true);
      setLoadError(null);
      const data = await getAllStudents();
      setStudents(data);
    } catch (err) {
      console.error(err);
      setLoadError(
        'Não foi possível carregar os alunos. Verifique sua conexão e a configuração do Firebase.',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadStudents();
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const isTypingInField =
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement;

      const isSlash = event.key === '/' && !isTypingInField;
      const isCtrlK = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';

      if (isSlash || isCtrlK) {
        event.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return students;
    }
    return students.filter((student) =>
      [student.name, student.email, student.course]
        .join(' ')
        .toLowerCase()
        .includes(term),
    );
  }, [students, search]);

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const paginatedStudents = filteredStudents.slice(startIndex, endIndex);

  const rangeStart = filteredStudents.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(endIndex, filteredStudents.length);

  const handleEdit = (student: Student) => {
    navigate(`/alunos/${student.id}/editar`);
  };

  const handleDelete = (student: Student) => {
    setStudentToDelete(student);
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) {
      return;
    }
    const deletedName = studentToDelete.name;
    try {
      setIsDeleting(true);
      await deleteStudent(studentToDelete.id);
      setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
      setStudentToDelete(null);
      toast.success(`${deletedName} foi removido(a) com sucesso.`);
    } catch (err) {
      console.error(err);
      toast.error('Falha ao remover o aluno. Tente novamente.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Alunos"
        subtitle="Gerencie os alunos cadastrados no sistema."
        actions={
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('/alunos/novo')}
          >
            <Plus size={16} />
            Novo aluno
          </button>
        }
      />

      {!isLoading && !loadError && <StudentsStats students={students} />}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            ref={searchInputRef}
            type="search"
            className="input pl-9 pr-12"
            placeholder="Buscar por nome, e-mail ou curso..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <kbd className="hidden sm:inline-flex absolute right-2 top-1/2 -translate-y-1/2 items-center px-1.5 py-0.5 text-[10px] font-mono text-slate-500 bg-slate-100 border border-slate-200 rounded">
            /
          </kbd>
        </div>

        {!isLoading && !loadError && filteredStudents.length > 0 && (
          <p className="text-sm text-slate-500">
            Mostrando{' '}
            <span className="font-medium text-slate-700">
              {rangeStart}
              {rangeEnd > rangeStart ? `–${rangeEnd}` : ''}
            </span>{' '}
            de{' '}
            <span className="font-medium text-slate-700">
              {filteredStudents.length}
            </span>{' '}
            {filteredStudents.length === 1 ? 'aluno' : 'alunos'}
            {search && filteredStudents.length !== students.length && (
              <span className="text-slate-400"> ({students.length} no total)</span>
            )}
          </p>
        )}
      </div>

      {loadError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </div>
      )}

      {isLoading ? (
        <StudentListSkeleton />
      ) : (
        <>
          <StudentList
            students={paginatedStudents}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <ConfirmDialog
        open={studentToDelete !== null}
        title="Remover aluno"
        description={
          studentToDelete
            ? `Tem certeza de que deseja remover ${studentToDelete.name}? Esta ação não pode ser desfeita.`
            : undefined
        }
        confirmLabel="Remover"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setStudentToDelete(null)}
      />
    </>
  );
};

export default StudentsListPage;
