"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { Editor } from "@tinymce/tinymce-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { useAddBlog, useGettingAllCategories } from "@/app/_services/queries";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface BlogFormInputs {
  title: string;
  slug: string;
  category: string;
  description: string;
  publishDate: string;
  thumbnail: FileList;
  featuredImage: FileList;
}

export default function BlogForm() {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { errors },
    reset
  } = useForm<BlogFormInputs>({
    defaultValues: {
      title: "",
      slug: "",
      category: "",
      description: "",
      publishDate: "",
      thumbnail:undefined,
      featuredImage:undefined
    },
  });

  // 2. Watch the 'title' field to auto-generate the slug
  const title = watch("title");

  const {data,isPending,isError} = useGettingAllCategories()

  useEffect(() => {
    const generatedSlug = title
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    setValue("slug", generatedSlug, { shouldValidate: true });
  }, [title, setValue]);

  const useBlog = useAddBlog()

  const onSubmit = (data: BlogFormInputs) => {
    console.log("Form Data Submitted:", data);
    console.log("Thumbnail File:", data.thumbnail[0]);
    console.log("Featured Image File:", data.featuredImage[0]);

    const formData = new FormData()

    formData.append("title",data.title)
    formData.append("slug",data.slug)
    formData.append("categoryId",data.category),
    formData.append("description",data.description)
    formData.append("publishDate",data.publishDate)
    if(data.thumbnail && data.thumbnail[0]){
      formData.append("thumbnail",data.thumbnail[0]);
    }

    if(data.featuredImage && data.featuredImage[0]){
      formData.append("featuredImage",data.featuredImage[0]);
    }

    useBlog.mutate({formData},{
      onSuccess:(res) => {
        toast.success("Blog Added Successfully")
        console.log("Blog Added Successfully",res)
        reset()
      },
      onError:(err) => {
        toast.error(err.message)
        console.log(err)
      }
    })


  };

  return (
    <Card className="max-w-6xl mx-auto mt-2 shadow-xl rounded-2xl">
      <CardContent className="p-6 space-y-6">
        <h2 className="text-2xl font-semibold">Add New Blog</h2>
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          {/* Title Input (Required for slug generation) */}
          <div className="flex flex-col space-y-1">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              type="text"
              disabled={isPending}
              placeholder="Enter blog title..."
              {...register("title", { required: "Title is required" })}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title.message}</p>
            )}
          </div>

          {/* Slug Input (Read-only, auto-generated) */}
          <div className="flex-col space-y-1 hidden">
            <Label htmlFor="slug">Slug (auto-generated)</Label>
            <Input
              id="slug"
              type="text"
              value={watch("slug")} // Display the watched value
              readOnly
              className="bg-gray-100"
              // Still register it, but mark it as disabled/read-only in the UI
              {...register("slug")}
            />
          </div>

          {/* Category Select (Using Controller for 3rd party/external components) */}
          <div className="flex flex-col space-y-1">
            <div className="flex flex-row gap-2"><Label htmlFor="category">Category</Label>
            {isPending ? <div className="animate-spin"><Loader2 /></div> : <div></div>}
            </div>
            <Controller
              name="category"
              control={control}
              rules={{ required: "Category is required" }}
              render={({ field }) => (
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={isPending}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent>
                  {data?.data.data.map((_) => (
                    <SelectItem value={_.id}>{_.categoryName}</SelectItem>
                  ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.category && (
              <p className="text-red-500 text-sm">{errors.category.message}</p>
            )}
          </div>

          {/* Rich Text Editor (TinyMCE) - Using Controller */}
          <div className="flex flex-col space-y-1">
            <Label>Description / Content</Label>
            <Controller
            disabled={isPending}
              name="description"
              control={control}
              rules={{ required: "Content is required" }}
              render={({ field }) => (
                <Editor
                  apiKey="atns0l1733m1a3qjexiquzsra7r0gj2aje1xk4iyz2lmbhn5" // **IMPORTANT: Replace with your actual API key**
                  onEditorChange={field.onChange} // TinyMCE's change handler maps to RHF's onChange
                  value={field.value}
                  init={{
                    height: 500,
                    menubar: true,
                    plugins: [
                      "advlist autolink lists link image charmap print preview anchor",
                      "searchreplace visualblocks code fullscreen",
                      "insertdatetime media table paste code help wordcount",
                    ],
                    toolbar:
                      "undo redo | formatselect | bold italic backcolor | \
                      alignleft aligncenter alignright alignjustify | \
                      bullist numlist outdent indent | removeformat | help",
                  }}
                />
              )}
            />
            {errors.description && (
              <p className="text-red-500 text-sm">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Publish Date Input */}
          <div className="flex flex-col space-y-1">
            <Label htmlFor="publishDate">Publish Date</Label>
            <Input
            disabled={isPending}
              id="publishDate"
              type="date"
              {...register("publishDate", {
                required: "Publish date is required",
              })}
            />
            {errors.publishDate && (
              <p className="text-red-500 text-sm">
                {errors.publishDate.message}
              </p>
            )}
          </div>

          {/* Image Thumbnail File Input */}
          <div className="flex flex-col space-y-1">
            <Label htmlFor="thumbnail">Image Thumbnail</Label>
            <Input
              id="thumbnail"
              disabled={isPending}
              type="file"
              accept="image/*"
              {...register("thumbnail", { required: "Thumbnail is required" })}
            />
            {errors.thumbnail && (
              <p className="text-red-500 text-sm">{errors.thumbnail.message}</p>
            )}
          </div>

          {/* Featured Image File Input */}
          <div className="flex flex-col space-y-1">
            <Label htmlFor="featuredImage">Featured Image</Label>
            <Input
              id="featuredImage"
              disabled={isPending}
              type="file"
              accept="image/*"
              {...register("featuredImage", {
                required: "Featured image is required",
              })}
            />
            {errors.featuredImage && (
              <p className="text-red-500 text-sm">
                {errors.featuredImage.message}
              </p>
            )}
          </div>

          {/* Form Actions */}
          <div className="flex flex-row justify-between space-x-3 pt-4">
            <div>
              <Button type="submit" className="">
                {useBlog.isPending ? <div><Loader2 /></div> : "Save"}
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={() => reset()}
              >
                Cancel
              </Button>
            </div>
            <div>
                <Button disabled={isPending} className="cursor-pointer" type="button" >
                    Preview
                </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
