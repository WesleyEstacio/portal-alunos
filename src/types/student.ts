import { z } from 'zod';

export const studentInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Informe o nome do aluno.')
    .min(3, 'O nome deve ter pelo menos 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.'),
  email: z
    .string()
    .trim()
    .min(1, 'Informe o e-mail.')
    .email('E-mail inválido.'),
  age: z
    .number({ error: 'Informe uma idade válida.' })
    .refine((value) => Number.isFinite(value), {
      message: 'Informe uma idade válida.',
    })
    .int('A idade deve ser um número inteiro.')
    .min(1, 'A idade deve ser maior que zero.')
    .max(120, 'Idade fora do intervalo permitido.'),
  course: z
    .string()
    .trim()
    .min(1, 'Informe o curso.')
    .max(120, 'O curso deve ter no máximo 120 caracteres.'),
});

export type StudentInput = z.infer<typeof studentInputSchema>;

export interface Student extends StudentInput {
  id: string;
  createdAt?: number;
  updatedAt?: number;
}
