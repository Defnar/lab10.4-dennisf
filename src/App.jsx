import { Route, Routes, Link } from "react-router-dom";
import "./App.css";
import Blog from "./pages/blog";
import PageNotFound from "./pages/PageNotFound";
import { AuthContext } from "./contexts/context";
import { useContext } from "react";
import LogInPage from "./pages/LogInPage";

function App() {
  const { authToken, logout } = useContext(AuthContext);
  console.log(authToken)

  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/blog/">Blogs</Link>
          </li>
          <li>
            {!authToken && <Link to="/login/">Log In</Link>}
            {authToken && <button onClick={logout}>Log Out</button>}
          </li>
        </ul>
      </nav>
      {authToken && <h2>Currently Logged In</h2>}
      <Routes>
        <Route path="/blog/*" element={<Blog />} />
        <Route path="/login/" element={<LogInPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
