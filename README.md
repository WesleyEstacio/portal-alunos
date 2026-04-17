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

---

## Estrutura do projeto

```
src/
├── components/        # Componentes reutilizáveis
│   ├── ConfirmDialog/
│   ├── Layout/
│   ├── PageHeader/
│   ├── StudentForm/
│   └── StudentList/
├── firebase/          # Inicialização do Firebase
│   └── config.ts
├── pages/             # Páginas / rotas da aplicação
│   ├── StudentCreatePage/
│   ├── StudentEditPage/
│   └── StudentsListPage/
├── services/          # Camada de acesso aos dados (Firestore)
│   └── studentsService.ts
├── types/             # Tipos e interfaces compartilhados
│   └── student.ts
├── App.tsx            # Definição das rotas
├── main.tsx           # Bootstrap da aplicação
└── index.css          # Estilos globais (Tailwind)
```

---

## Pré-requisitos

- **Node.js 18+** e **npm**
- Um projeto no **Firebase** com **Firestore** habilitado

---

## Configuração do Firebase

1. Acesse o [console do Firebase](https://console.firebase.google.com/) e crie (ou selecione) um projeto.
2. Em **Build → Firestore Database**, habilite o Firestore (modo de teste é suficiente para o desafio).
3. Em **Configurações do projeto → Seus apps**, registre um app **Web** e copie as credenciais.
4. Na raiz do projeto, crie um arquivo `.env` a partir do exemplo:

   ```bash
   cp .env.example .env
   ```

5. Preencha o `.env` com as credenciais do seu projeto Firebase:

   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

> A coleção utilizada no Firestore é `students`. Ela é criada automaticamente no primeiro cadastro.

### Regras sugeridas do Firestore (modo de desenvolvimento)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{studentId} {
      allow read, write: if true;
    }
  }
}
```

> As regras acima são apenas para facilitar o desenvolvimento. Em produção, configure autenticação e regras mais restritas.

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

- **Cadastro** de alunos (`Nome`, `E-mail`, `Idade`, `Curso`) com validação de formulário.
- **Listagem** paginada em tabela responsiva, com busca por nome, e-mail ou curso.
- **Edição** dos dados de um aluno existente.
- **Exclusão** com confirmação via modal.
- Todas as operações são refletidas em tempo real no **Firestore**.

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
- **Tipagem forte**: a interface `Student` e o tipo `StudentInput` garantem consistência em toda a aplicação.
- **Desacoplamento do Firebase**: a camada de serviço abstrai a API do Firestore; trocar de backend exige alterar apenas `services/`.
- **Acessibilidade**: labels associadas aos inputs, foco visível, diálogo de confirmação com `role="dialog"` e suporte à tecla `Esc`.
