import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";
import AuthLayout from "../components/AuthLayout";

const Register = () => {
  const navigate = useNavigate();
  const isAuth = useAuthStore((state) => state.isAuth);
  const [newUser, setNewUser] = useState({
    user: "",
    password: "",
    email: "",
  });

  const onChangeNewUser = (event) => {
    setNewUser({
      ...newUser,
      [event.target.name]: event.target.value,
    });
  };

  const handleRegister = (event) => {
    event.preventDefault();
    fetch("http://localhost:3000/usuarios/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((response) => response.json())
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    if (isAuth) {
      navigate("/");
    }
  }, [isAuth]);

  return (
    <AuthLayout title="Creá tu" accent="cuenta.">
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          required
          type="text"
          name="user"
          placeholder="Usuario"
          aria-label="Usuario"
          autoComplete="username"
          onChange={onChangeNewUser}
          className="field"
        />
        <input
          required
          type="email"
          name="email"
          placeholder="E-mail"
          aria-label="E-mail"
          autoComplete="email"
          onChange={onChangeNewUser}
          className="field"
        />
        <input
          required
          type="password"
          name="password"
          placeholder="Contraseña"
          aria-label="Contraseña"
          autoComplete="new-password"
          onChange={onChangeNewUser}
          className="field"
        />
        <button type="submit" className="btn-primary w-full py-3">
          Registrarme
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-3 text-sm">
        <button type="button" onClick={() => navigate("/login")} className="btn-ghost w-full py-3">
          Ya tengo cuenta
        </button>
        <a href="#" className="text-texto/75 underline underline-offset-4 hover:text-texto">
          Términos y condiciones
        </a>
      </div>
    </AuthLayout>
  );
};

export default Register;
