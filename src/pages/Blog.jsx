import { Link, Route, Routes } from "react-router-dom";
import DisplayBlogPost from "../components/BlogPost";

export default function Blog() {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="cheesepost">Cheese Post</Link>
          </li>
          <li>
            <Link to="zombiepost">Zombie Post</Link>
          </li>
          <li>
            <Link to="baconpost">Bacon Post</Link>
          </li>
          <li>
            <Link to="catpost">Cat Post</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path=":slug" element={<DisplayBlogPost />} />
      </Routes>
    </>
  );
}
