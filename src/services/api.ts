import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5200/api"
});

export interface Post {
  id: number;
  text: string;
  likes: number;
  dislikes: number;
  comments: { id: number; text: string }[];
  createdAt: string;
}

export const getPosts = () => API.get<Post[]>("/posts");
export const createPost = (data: { text: string }) => API.post<Post>("/posts", data);
export const likePost = (id: number) => API.post<Post>(`/posts/${id}/like`);
export const dislikePost = (id: number) => API.post<Post>(`/posts/${id}/dislike`);
