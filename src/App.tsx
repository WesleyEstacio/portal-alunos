import { Navigate, Route, Routes } from 'react-router-dom';
import { Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Layout from './components/Layout/Layout';
import StudentsListPage from './pages/StudentsListPage/StudentsListPage';
import StudentCreatePage from './pages/StudentCreatePage/StudentCreatePage';
import StudentEditPage from './pages/StudentEditPage/StudentEditPage';

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/alunos" replace />} />
          <Route path="/alunos" element={<StudentsListPage />} />
          <Route path="/alunos/novo" element={<StudentCreatePage />} />
          <Route path="/alunos/:id/editar" element={<StudentEditPage />} />
          <Route path="*" element={<Navigate to="/alunos" replace />} />
        </Route>
      </Routes>

      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </>
  );
};

export default App;
