import { useContext } from "react";
import { AuthContext } from "../contexts/context";
import { useNavigate } from "react-router-dom";

export default function LogInPage() {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const goBack = () => {
    navigate("/");
  }

  const handleLogIn = () => {
    login();
    goBack();
  }
  return (
    <>
      <label htmlFor="login-button">Log in?</label>
      <button type="button" onClick={handleLogIn}>
        Log in
      </button>
      <button type="button" onClick={goBack}>Back </button>
    </>
  );
}
