// src/types/pocketbase-types.ts

// 定义 Post 的数据结构
export interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  published: boolean;
  created: string;
  updated: string;
  // 添加 heroImage 属性
  heroImage?: string; // 使用 ? 表示此字段是可选的
}