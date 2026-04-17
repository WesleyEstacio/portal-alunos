import { useEffect, useState, type FormEvent } from 'react';
import type { Student, StudentInput } from '../../types/student';

interface StudentFormProps {
  initialValues?: Student;
  submitLabel?: string;
  onSubmit: (values: StudentInput) => Promise<void> | void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  age?: string;
  course?: string;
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
  const [values, setValues] = useState<StudentInput>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (initialValues) {
      setValues({
        name: initialValues.name,
        email: initialValues.email,
        age: initialValues.age,
        course: initialValues.course,
      });
    }
  }, [initialValues]);

  const validate = (input: StudentInput): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!input.name.trim()) {
      nextErrors.name = 'Informe o nome do aluno.';
    }

    if (!input.email.trim()) {
      nextErrors.email = 'Informe o e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      nextErrors.email = 'E-mail inválido.';
    }

    if (!input.age || input.age <= 0) {
      nextErrors.age = 'Informe uma idade válida.';
    } else if (input.age > 120) {
      nextErrors.age = 'Idade fora do intervalo permitido.';
    }

    if (!input.course.trim()) {
      nextErrors.course = 'Informe o curso.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: StudentInput = {
      name: values.name.trim(),
      email: values.email.trim(),
      age: Number(values.age),
      course: values.course.trim(),
    };

    const nextErrors = validate(payload);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="label">
          Nome
        </label>
        <input
          id="name"
          type="text"
          className="input"
          placeholder="Nome completo do aluno"
          value={values.name}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, name: event.target.value }))
          }
          autoComplete="off"
        />
        {errors.name && (
          <p className="text-xs text-red-600 mt-1">{errors.name}</p>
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
          value={values.email}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, email: event.target.value }))
          }
          autoComplete="off"
        />
        {errors.email && (
          <p className="text-xs text-red-600 mt-1">{errors.email}</p>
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
            value={values.age || ''}
            onChange={(event) =>
              setValues((prev) => ({
                ...prev,
                age: Number(event.target.value),
              }))
            }
          />
          {errors.age && (
            <p className="text-xs text-red-600 mt-1">{errors.age}</p>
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
            value={values.course}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, course: event.target.value }))
            }
            autoComplete="off"
          />
          {errors.course && (
            <p className="text-xs text-red-600 mt-1">{errors.course}</p>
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
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Salvando...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
