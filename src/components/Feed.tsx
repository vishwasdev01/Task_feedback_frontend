import { useEffect, useState } from "react";
import PostForm from "./PostForm";
import PostItem from "./PostItem";
import { getPosts, type Post } from "../services/api";


export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    const res = await getPosts();
    setPosts(res.data);
  };

  const handlePostCreated = (newPost: Post) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  return (
    <div className="max-w-lg mx-auto mt-6">
      <PostForm onPostCreated={handlePostCreated} />
      {posts.map((post) => (
        <PostItem key={post.id} post={post} onUpdate={handleUpdatePost} />
      ))}
    </div>
  );
}
