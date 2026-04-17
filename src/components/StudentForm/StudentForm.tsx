import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save, X } from 'lucide-react';
import {
  studentInputSchema,
  type Student,
  type StudentInput,
} from '../../types/student';

interface StudentFormProps {
  initialValues?: Student;
  submitLabel?: string;
  onSubmit: (values: StudentInput) => Promise<void> | void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

const emptyForm: StudentInput = {
  name: '',
  email: '',
  age: 0,
  course: '',
};

const StudentForm = ({
  initialValues,
  submitLabel = 'Salvar',
  onSubmit,
  onCancel,
  isSubmitting = false,
}: StudentFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentInput>({
    resolver: zodResolver(studentInputSchema),
    defaultValues: emptyForm,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    if (initialValues) {
      reset({
        name: initialValues.name,
        email: initialValues.email,
        age: initialValues.age,
        course: initialValues.course,
      });
    }
  }, [initialValues, reset]);

  const handleFormSubmit = handleSubmit(async (values) => {
    await onSubmit(values);
  });

  return (
    <form onSubmit={handleFormSubmit} className="card p-6 space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="label">
          Nome
        </label>
        <input
          id="name"
          type="text"
          className="input"
          placeholder="Nome completo do aluno"
          autoComplete="off"
          aria-invalid={errors.name ? 'true' : 'false'}
          {...register('name')}
        />
        {errors.name && (
          <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="label">
          E-mail
        </label>
        <input
          id="email"
          type="email"
          className="input"
          placeholder="email@exemplo.com"
          autoComplete="off"
          aria-invalid={errors.email ? 'true' : 'false'}
          {...register('email')}
        />
        {errors.email && (
          <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="age" className="label">
            Idade
          </label>
          <input
            id="age"
            type="number"
            min={1}
            max={120}
            className="input"
            placeholder="Ex: 22"
            aria-invalid={errors.age ? 'true' : 'false'}
            {...register('age', { valueAsNumber: true })}
          />
          {errors.age && (
            <p className="text-xs text-red-600 mt-1">{errors.age.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="course" className="label">
            Curso
          </label>
          <input
            id="course"
            type="text"
            className="input"
            placeholder="Ex: Engenharia de Software"
            autoComplete="off"
            aria-invalid={errors.course ? 'true' : 'false'}
            {...register('course')}
          />
          {errors.course && (
            <p className="text-xs text-red-600 mt-1">{errors.course.message}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        {onCancel && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            <X size={16} />
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              <Save size={16} />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
