export class DuplicateStudentError extends Error {
  constructor(
    message = 'Já existe um aluno com este nome cadastrado neste curso.',
  ) {
    super(message);
    this.name = 'DuplicateStudentError';
  }
}
