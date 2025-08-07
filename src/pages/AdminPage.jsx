import { useContext, useEffect } from "react";
import { AuthContext } from "../contexts/context";
import { useNavigate } from "react-router-dom";

export default function AdminPage() {
  const { authToken } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authToken) {
      navigate("/login/");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authToken]);

  return <h2>This is the admin panel, go crazy!</h2>
}
