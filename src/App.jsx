import { Route, Routes, Link } from "react-router-dom";
import "./App.css";
import Blog from "./pages/blog";
import PageNotFound from "./pages/PageNotFound";
import { AuthContext } from "./contexts/context";
import { useContext } from "react";
import LogInPage from "./pages/LogInPage";
import AdminPage from "./pages/AdminPage";

function App() {
  const { authToken, logout } = useContext(AuthContext);
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/blog/">Blogs</Link>
          </li>

          {authToken && (
            <li>
              <Link to="/admin/">Admin Page</Link>
            </li>
          )}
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
        <Route path="/admin/" element={<AdminPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
