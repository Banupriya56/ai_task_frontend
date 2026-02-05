import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";
import { useAuthStore } from "./store/authStore";

function App() {
  const token = useAuthStore((s) => s.token);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/tasks"
          element={token ? <Tasks /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to={token ? "/tasks" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;