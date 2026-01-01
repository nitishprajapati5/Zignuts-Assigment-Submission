export type Category = {
  id: string;
  categoryName: string;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export type Blog = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  description: string;
  publishDate: string;       
  thumbnail: string;
  featuredImage: string;
  isDeleted: boolean;
  category: Category;       
}

export interface BlogResponse {
  message: string;
  data: Blog[] | [];
}
