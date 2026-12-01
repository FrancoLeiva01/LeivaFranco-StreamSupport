import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import AuthLayout from "../components/AuthLayout";

const Login = () => {
  const [password, setPassword] = useState();
  const [user, setUser] = useState();
  const setUsername = useAuthStore((state) => state.setUsername);
  const setToken = useAuthStore((state) => state.setToken);
  const isAuth = useAuthStore((state) => state.isAuth);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const data = {
      username: user,
      password: password,
    };
    fetch("http://localhost:3000/usuarios/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (!response.ok) {
          return response.json().then((err) => {
            throw new Error(err.message || "Error en el inicio de sesión");
          });
        }
        return response.json();
      })
      .then((result) => {
        setToken(result.token);
        setUsername(user);
        navigate("/");
      })
      .catch((error) => {
        console.error("Error en el inicio de sesión:", error);
        alert(error.message);
      });
  };

  useEffect(() => {
    if (isAuth) {
      navigate("/");
    }
  }, [isAuth]);

  return (
    <AuthLayout title="Hola de" accent="nuevo.">
      <form onSubmit={handleLogin} className="space-y-4">
        <input
          required
          onChange={(e) => setUser(e.target.value)}
          className="field"
          type="text"
          placeholder="Usuario"
          aria-label="Usuario"
          autoComplete="username"
        />
        <input
          required
          onChange={(e) => setPassword(e.target.value)}
          className="field"
          type="password"
          placeholder="Contraseña"
          aria-label="Contraseña"
          autoComplete="current-password"
        />
        <button type="submit" className="btn-primary w-full py-3">
          Iniciar sesión
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-texto/75">
        ¿No tenés cuenta?{" "}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="font-semibold text-texto underline underline-offset-4 cursor-pointer"
        >
          Creá una
        </button>
      </p>
    </AuthLayout>
  );
};

export default Login;
