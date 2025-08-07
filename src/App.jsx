import {  Route, Routes, Link } from "react-router-dom";
import "./App.css";
import Blog from "./pages/blog";
import PageNotFound from "./pages/PageNotFound";

function App() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/blog/">Blogs</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/blog/*" element={<Blog />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
