"use client";

import { usePathname } from "next/navigation";
import { useGetBlogBasedOnId } from "@/app/_services/queries";
import { Loader2 } from "lucide-react";

export default function Page() {
  const pathname = usePathname();
  const slug = pathname.split("/")[2];

  const { data, isLoading } = useGetBlogBasedOnId(slug);

  if (isLoading) return <div className="flex flex-row justify-center items-center"><Loader2 className="animate-spin" /></div>;

  const blog = data?.data?.data;
  if (!blog) return <div>Blog not found</div>;

  const formatDate = (isoDate: string) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-5">
      {blog.featuredImage && (
        <div className="w-full mb-8">
          <img
            src={`http://localhost:3001/uploads/${blog.featuredImage}`}
            alt={blog.title}
            className="w-full h-80 object-cover rounded-2xl shadow-md"
          />
        </div>
      )}

      <h1 className="text-4xl sm:text-5xl font-bold mb-4 leading-tight">
        {blog.title}
      </h1>

      <div className="flex items-center gap-3 mb-6 text-gray-500">
        <span className="px-3 py-1 bg-gray-200 rounded-full text-sm text-gray-700">
          {blog.category}
        </span>
        <span className="text-sm">{formatDate(blog.publishDate)}</span>
      </div>

      {blog.thumbnail && (
        <div className="my-8 flex justify-center">
          <img
            src={`http://localhost:3001/uploads/${blog.thumbnail}`}
            alt="Thumbnail"
            className="rounded-xl shadow-lg max-h-64 object-cover"
          />
        </div>
      )}

      <div
        className="prose prose-lg max-w-none leading-relaxed text-gray-800"
        dangerouslySetInnerHTML={{ __html: blog.description }}
      ></div>
    </div>
  );
}
