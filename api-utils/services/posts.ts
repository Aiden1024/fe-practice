// services/posts.ts
import { get, post } from '../api';

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// 获取所有posts
export async function getPosts(): Promise<Post[]> {
  const response = await get<Post[]>('/posts');
  return response.data;
}

// 获取单个post
export async function getPostById(id: number): Promise<Post> {
  const response = await get<Post>(`/posts/${id}`);
  return response.data;
}