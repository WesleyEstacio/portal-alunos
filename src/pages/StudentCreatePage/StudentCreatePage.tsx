import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/PageHeader/PageHeader';
import StudentForm from '../../components/StudentForm/StudentForm';
import { createStudent } from '../../services/studentsService';
import type { StudentInput } from '../../types/student';

const StudentCreatePage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: StudentInput) => {
    try {
      setIsSubmitting(true);
      setError(null);
      await createStudent(values);
      navigate('/alunos');
    } catch (err) {
      console.error(err);
      setError('Não foi possível cadastrar o aluno. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Novo aluno"
        subtitle="Preencha os dados abaixo para cadastrar um aluno."
      />

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <StudentForm
        submitLabel="Cadastrar aluno"
        onSubmit={handleSubmit}
        onCancel={() => navigate('/alunos')}
        isSubmitting={isSubmitting}
      />
    </>
  );
};

export default StudentCreatePage;
