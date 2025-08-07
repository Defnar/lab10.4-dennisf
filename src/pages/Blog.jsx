import { Link, Route, Routes } from "react-router-dom";
import DisplayBlogPost from "../components/BlogPost";

export default function Blog() {
   

    return (
        <>
        <nav>
        <li><Link></Link></li>
        <li><Link></Link></li>
        <li><Link></Link></li>
        <li><Link></Link></li>
        </nav>
        <Routes>
            <Route path="../components/BlogPost/:slug" element={<DisplayBlogPost />} />
        </Routes>
        </>
    ) 
}