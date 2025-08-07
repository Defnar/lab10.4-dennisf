import { Link, Route, Routes } from "react-router-dom";
import DisplayBlogPost from "../components/BlogPost";

export default function Blog() {
  return (
    <>
    <h2>Select a blog post</h2>
      <nav>
        <ul>
          <li>
            <Link to="/blog/cheesepost">Cheese Post</Link>
          </li>
          <li>
            <Link to="/blog/zombiepost">Zombie Post</Link>
          </li>
          <li>
            <Link to="/blog/baconpost">Bacon Post</Link>
          </li>
          <li>
            <Link to="/blog/catpost">Cat Post</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/:slug" element={<DisplayBlogPost />} />
      </Routes>
    </>
  );
}
