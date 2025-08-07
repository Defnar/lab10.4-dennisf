import { useParams } from "react-router-dom";
import { blogPosts } from "../lib/posts";

export default function DisplayBlogPost() {
  const { slug } = useParams();

  const post = blogPosts.find((bPost) => bPost.slug === slug);

  return (
    <>
      {post !== null && (
        <div>
          <h2>{post.name}</h2>
          <section>{post.text}</section>
        </div>
      )}
      {post == null && <h2>Post Not Found</h2>}
    </>
  );
}
