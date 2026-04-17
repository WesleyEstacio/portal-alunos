import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageHeader from '../../components/PageHeader/PageHeader';
import StudentList from '../../components/StudentList/StudentList';
import ConfirmDialog from '../../components/ConfirmDialog/ConfirmDialog';
import { deleteStudent, getAllStudents } from '../../services/studentsService';
import type { Student } from '../../types/student';

const StudentsListPage = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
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
      setLoadError('Não foi possível carregar os alunos. Verifique sua conexão e a configuração do Firebase.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadStudents();
  }, []);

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
            + Novo aluno
          </button>
        }
      />

      <div className="mb-4">
        <input
          type="search"
          className="input max-w-sm"
          placeholder="Buscar por nome, e-mail ou curso..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {loadError && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </div>
      )}

      {isLoading ? (
        <div className="card p-10 text-center text-sm text-slate-500">
          Carregando alunos...
        </div>
      ) : (
        <StudentList
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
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
