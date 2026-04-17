import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PageHeader from '../../components/PageHeader/PageHeader';
import StudentForm from '../../components/StudentForm/StudentForm';
import { createStudent } from '../../services/studentsService';
import { DuplicateStudentError } from '../../services/errors';
import type { StudentInput } from '../../types/student';

const StudentCreatePage = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values: StudentInput) => {
    try {
      setIsSubmitting(true);
      await createStudent(values);
      toast.success('Aluno cadastrado com sucesso!');
      navigate('/alunos');
    } catch (err) {
      console.error(err);
      if (err instanceof DuplicateStudentError) {
        toast.warning(err.message);
      } else {
        toast.error('Não foi possível cadastrar o aluno. Tente novamente.');
      }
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
