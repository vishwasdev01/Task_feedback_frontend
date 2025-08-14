

import { dislikePost, likePost, type Post } from "../services/api";

interface PostItemProps {
  post: Post;
  onUpdate: (post: Post) => void;
}

export default function PostItem({ post, onUpdate }: PostItemProps) {
  const handleLike = async () => {
    const res = await likePost(post.id);
    onUpdate(res.data);
  };

  const handleDislike = async () => {
    const res = await dislikePost(post.id);
    onUpdate(res.data);
  };

  return (
    <div className="border p-3 rounded mb-2">
      <p className="mb-2">{post.text}</p>
      <div className="flex gap-4 items-center text-sm">
        <button
          onClick={handleLike}
          className="bg-green-500 px-2 py-1 text-white rounded"
        >
          👍 {post.likes}
        </button>
        <button
          onClick={handleDislike}
          className="bg-red-500 px-2 py-1 text-white rounded"
        >
          👎 {post.dislikes}
        </button>
      </div>
    </div>
  );
}
