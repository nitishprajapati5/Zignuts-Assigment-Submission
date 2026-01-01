import { useQuery, useMutation } from "@tanstack/react-query";
import { addCategory, getAllBlogs, getAllCategories, loginUser, registerUser, saveBlogData, updateCategories,getBlogBasedOnId } from "./api";

export function useLoginQuery() {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      console.log("Calling loginUser API with", email, password);
      return await loginUser(email, password);
    },
  });
}

export function useRegistrationMutation() {
  return useMutation({
    mutationKey: ["register"],
    mutationFn: async ({
      name,
      email,
      password,
    }: {
      name: string;
      email: string;
      password: string;
    }) => {
      const response = await registerUser(name, email, password);
      return response;
    },
  });
}

export function useAddingCategoriesMutation() {
  return useMutation({
    mutationKey: ["addCategory"],
    mutationFn: async ({ category }: { category: string }) => {
      return await addCategory(category);
    },
  });
}

export function useGettingAllCategories() {
  return useQuery({
    queryKey: ["getCategories"],
    queryFn: () => getAllCategories(),
  });
}

export function useUpdatingAllCategories(){
  return useMutation({
    mutationKey:['updateCategories'],
    mutationFn:async ({id,categoryName}:{id:string,categoryName:string}) => {
      return updateCategories(id,categoryName)
    }
  })
}

export function useAddBlog(){
  return useMutation({
    mutationKey:['addBlog'],
    mutationFn:async({formData}:{formData:FormData}) =>{
      return saveBlogData(formData)
    }
  })
}

export function useGetAllBogs(){
  return useQuery({
    queryKey:['getAllBlogs'],
    queryFn:() => getAllBlogs()
  })
}

export function useGetBlogBasedOnId(slug: string){
  return useQuery({
    queryKey:['getBlogBasedOnId', slug],
    queryFn: async () => {
      return getBlogBasedOnId(slug)
    }
  })
}
