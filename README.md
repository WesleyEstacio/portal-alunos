# Portal de Gestão de Alunos

Aplicação web para gerenciamento de alunos (cadastro, listagem, edição e exclusão), integrada ao **Firebase Firestore**.

Desenvolvido como parte do desafio técnico Front-end Pleno.

---

## Tecnologias

- **React 18** + **TypeScript**
- **Vite** como bundler
- **Firebase / Firestore** para persistência
- **TailwindCSS** para estilização
- **React Router** para navegação
- **React Hook Form** + **Zod** para validação de formulários
- **React Toastify** para notificações
- **Framer Motion** para animações
- **Lucide React** para ícones

---

## Estrutura do projeto

```
src/
├── components/                  # Componentes reutilizáveis
│   ├── ConfirmDialog/           # Modal de confirmação (ex.: exclusão)
│   ├── CourseBadge/             # Badge colorido determinístico por curso
│   ├── Layout/                  # Header, footer e wrapper principal
│   ├── PageHeader/              # Cabeçalho reutilizável de páginas
│   ├── Pagination/              # Paginação da listagem
│   ├── StudentForm/             # Formulário de criação e edição
│   ├── StudentList/             # Tabela (desktop) e cards (mobile)
│   ├── StudentListSkeleton/     # Skeleton loader da listagem
│   └── StudentsStats/           # Cards de estatísticas (dashboard)
├── firebase/                    # Inicialização do Firebase
│   └── config.ts
├── pages/                       # Páginas / rotas da aplicação
│   ├── StudentCreatePage/
│   ├── StudentEditPage/
│   └── StudentsListPage/
├── services/                    # Camada de acesso aos dados (Firestore)
│   ├── errors.ts                # Erros customizados (ex.: DuplicateStudentError)
│   └── studentsService.ts
├── types/                       # Tipos, interfaces e schemas compartilhados
│   └── student.ts               # Schema Zod + tipos inferidos
├── utils/                       # Utilitários
│   └── colorFromString.ts       # Cores determinísticas a partir de string
├── App.tsx                      # Definição das rotas
├── main.tsx                     # Bootstrap da aplicação
└── index.css                    # Estilos globais (Tailwind)
```

---

## Pré-requisitos

- **Node.js 18+** e **npm**

---

## Configuração do ambiente

Na raiz do projeto, crie um arquivo `.env` a partir do exemplo e preencha com as credenciais do Firebase:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

> **Credenciais do Firebase**
>
> Por questões de segurança, o arquivo `.env` **não está versionado** neste repositório.
>
> Caso precise das credenciais para rodar o projeto, **entre em contato comigo que eu disponibilizo**.

---

## Como rodar

Instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173`.

### Outros scripts

```bash
npm run build     # gera a build de produção (type-check + bundle)
npm run preview   # serve a build de produção localmente
npm run lint      # executa o ESLint (quando configurado)
```

---

## Funcionalidades

### CRUD de alunos
- **Cadastro** de alunos (`Nome`, `E-mail`, `Idade`, `Curso`) com validação baseada em schema.
- **Listagem** em tabela responsiva (desktop) e cards (mobile), ordenada por data de criação (mais recentes primeiro).
- **Edição** dos dados de um aluno existente.
- **Exclusão** com confirmação via modal.
- **Prevenção de duplicados**: não é permitido cadastrar dois alunos com o mesmo nome no mesmo curso (comparação case-insensitive e insensível a acentos).
- Todas as operações são refletidas no **Firestore**.

### Experiência do usuário
- **Dashboard de estatísticas**: total de alunos, cursos únicos e idade média.
- **Busca em tempo real** por nome, e-mail ou curso.
- **Atalho de teclado** `/` ou `Ctrl/Cmd + K` para focar o campo de busca.
- **Paginação** no lado do cliente com contador de resultados.
- **Badges coloridos** e determinísticos por curso (mesma cor sempre para o mesmo curso).
- **Skeleton loader** enquanto a lista carrega.
- **Toasts** (`react-toastify`) para feedback de sucesso/erro em ações.
- **Animações suaves** com Framer Motion ao inserir/remover/filtrar itens.
- **Truncate com tooltip** em textos longos da tabela (`...` + `title` no hover).
- **Responsividade**: layout adapta-se para tablet e mobile.

### Validação de formulário
- Schemas com **Zod** como fonte única de verdade.
- Integração com **React Hook Form** via `zodResolver`.
- Erros aparecem ao submeter e **somem automaticamente** conforme o usuário corrige.

---

## Rotas

| Rota                     | Descrição                        |
| ------------------------ | -------------------------------- |
| `/alunos`                | Lista de alunos                  |
| `/alunos/novo`           | Formulário de cadastro           |
| `/alunos/:id/editar`     | Formulário de edição             |

---

## Considerações de arquitetura

- **Separação de responsabilidades**: páginas coordenam estado e navegação, componentes são visuais/reutilizáveis e o `services/studentsService.ts` concentra o acesso ao Firestore.
- **Tipagem forte**: schema Zod como fonte única de verdade, com o tipo `StudentInput` inferido automaticamente e a interface `Student` estendendo-o.
- **Desacoplamento do Firebase**: a camada de serviço abstrai a API do Firestore; trocar de backend exige alterar apenas `services/`.
- **Erros de domínio**: classes de erro customizadas (ex.: `DuplicateStudentError`) permitem tratamento específico na UI.
- **Acessibilidade**: labels associadas aos inputs, foco visível, diálogo de confirmação com `role="dialog"`, suporte à tecla `Esc` e atalhos de teclado na listagem.
