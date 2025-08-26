import { useEffect, useState } from "react";
import matter from "gray-matter";

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    try {
      const context = require.context("../content/posts", false, /\.md$/);
      const keys = context.keys();
      const values = keys.map(context);

      const loadedPosts = keys.map((key, i) => {
        const raw = values[i].default;
        const { data, content } = matter(raw);
        return { ...data, content };
      });

      setPosts(loadedPosts);
    } catch (err) {
      console.error("Error loading posts", err);
    }
  }, []);

  return (
    <div>
      <h1>My Blog</h1>
      {posts.map((post, i) => (
        <article key={i} style={{ borderBottom: "1px solid #ccc", margin: "1rem 0" }}>
          <h2>{post.title}</h2>
          <p>{post.content.slice(0, 150)}...</p>
          <small>{new Date(post.date).toDateString()}</small>
        </article>
      ))}
    </div>
  );
}

export default PostList;
