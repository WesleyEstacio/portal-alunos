import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/PageHeader/PageHeader';
import StudentForm from '../../components/StudentForm/StudentForm';
import { getStudentById, updateStudent } from '../../services/studentsService';
import type { Student, StudentInput } from '../../types/student';

const StudentEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [student, setStudent] = useState<Student | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStudent = async () => {
      if (!id) {
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const result = await getStudentById(id);

        if (!result) {
          setError('Aluno não encontrado.');
          return;
        }

        setStudent(result);
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar o aluno.');
      } finally {
        setIsLoading(false);
      }
    };

    void loadStudent();
  }, [id]);

  const handleSubmit = async (values: StudentInput) => {
    if (!id) {
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      await updateStudent(id, values);
      navigate('/alunos');
    } catch (err) {
      console.error(err);
      setError('Não foi possível atualizar o aluno. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Editar aluno"
        subtitle="Atualize os dados do aluno selecionado."
      />

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="card p-10 text-center text-sm text-slate-500">
          Carregando dados do aluno...
        </div>
      ) : student ? (
        <StudentForm
          initialValues={student}
          submitLabel="Salvar alterações"
          onSubmit={handleSubmit}
          onCancel={() => navigate('/alunos')}
          isSubmitting={isSubmitting}
        />
      ) : (
        !error && (
          <div className="card p-10 text-center text-sm text-slate-500">
            Aluno não disponível.
          </div>
        )
      )}
    </>
  );
};

export default StudentEditPage;
