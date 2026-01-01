import axios from "axios";
import LoginResponse from "../_types/LoginResponse";
import RegistrationResponse from "../_types/RegistrationResponse";
import {
  AUTH_ENDPOINT,
  BLOG_ENDPOINT,
  CATEGORY_ENDPOINT,
} from "../_constants/APIConstants";
import TgetAllCategories from "../_types/getAllCategories";
import { BlogResponse } from "../_types/Blogs";

export async function loginUser(email: string, password: string) {
  try {
    console.log("API Call to loginUser with API Page", email, password);
    return await axios.post<LoginResponse>(
      `${AUTH_ENDPOINT}/login`,
      {
        email,
        password,
      },
      { withCredentials: true }
    );
  } catch (error) {
    console.error("Error during loginUser API call:", error);
  }
}

export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  return await axios.post<RegistrationResponse>(
    `${AUTH_ENDPOINT}/register`,
    {
      name,
      email,
      password,
      isAdmin: false,
    },
    { withCredentials: true }
  );
}

export async function addCategory(category: string) {
  return await axios.post(
    `${CATEGORY_ENDPOINT}/addCategory`,
    {
      category,
    },
    { withCredentials: true }
  );
}

export async function getAllCategories() {
  return await axios.get<TgetAllCategories>(
    `${CATEGORY_ENDPOINT}/getAllCategories`,
    {
      withCredentials: true,
    }
  );
}

export async function updateCategories(id: string, categoryName: string) {
  return await axios.post(
    `${CATEGORY_ENDPOINT}/updateCategories`,
    {
      id,
      categoryName,
    },
    { withCredentials: true }
  );
}

export async function saveBlogData(formData: FormData) {
  return await axios.post(`${BLOG_ENDPOINT}/addBlog`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export async function getAllBlogs() {
  return await axios.get<BlogResponse>(`${BLOG_ENDPOINT}/getAllBlogs`, {
    withCredentials: true,
  });
}

export async function getBlogBasedOnId(slug:string){
  return await axios.get(`${BLOG_ENDPOINT}/getAllBlogs/${slug}`,{
    withCredentials:true
  })
}
