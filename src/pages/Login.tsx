import API from "../services/api";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", {
        email: "test@gmail.com",
        password: "123456",
      });
      login(res.data.access_token);
      navigate("/tasks"); // redirect to dashboard
    } catch (err) {
      console.error("Login failed", err);
      alert("Login failed");
    }
  };


  return <button onClick={handleLogin}>Login</button>;
}