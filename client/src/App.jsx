import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useContext, useEffect } from "react";
import { Context } from "./main";
import BoardPage from "./pages/dashboard/Board/BoardPage";
import Dashboard from "./pages/dashboard/Dashboard/Dashboard";
import LoginForm from "./pages/auth/LoginForm/LoginForm";
import InvitePage from "./pages/members/InvitePage/InvitePage";
import { observer } from "mobx-react-lite";
import ProfilePage from "./pages/members/Profile/ProfilePage";
import "./styles/global.css";

const App = observer(() => {
  const { authStore } = useContext(Context);

  useEffect(() => {
    authStore.checkAuth();
  }, []);

  console.log("isAuth:", authStore.isAuth);

  if (authStore.isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <ToastContainer position="top-right" />
      <Routes>
        <Route path="/invite/:token" element={<InvitePage />} />
        {!authStore.isAuth ? (
          <>
            <Route path="/login" element={<LoginForm />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <>
            <Route path="/" element={<Dashboard />} />
            <Route path="/board/:boardId" element={<BoardPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </>
  );
});

export default App;
