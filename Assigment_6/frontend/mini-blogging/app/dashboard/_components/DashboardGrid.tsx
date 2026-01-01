"use client";
import { LayoutDashboardIcon, Loader2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useGetAllBogs } from "../../_services/queries";
import { Blog, BlogResponse } from "../../_types/Blogs";
import { FILE_PATH } from "../../_constants/APIConstants";
import { useSlug } from "@/app/_Providers/SlugProvider";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { useAppSelector } from "@/app/_store/hook";
import { clearUser, getUser } from "@/app/_store/userSlice";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";

export default function DashboardGrid() {
  const router = useRouter();
  const dispatch = useDispatch();

  const formatDate = (isoDate: string) => {
    return new Date(isoDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const [gridData, setGridData] = useState<BlogResponse | null>(null);
  const [search, setSearch] = useState("");
  const user = useAppSelector(getUser);

  if (!user) {
    router.push("/login");
    return null;
  }

  const { data, isPending } = useGetAllBogs();
  const { navigate } = useSlug();

  useEffect(() => {
    if (data) setGridData(data.data);
  }, [data]);

  const handleSlugChange = (slug: string, id: string) => {
    navigate(slug, id);
  };

  const handleLogout = () => {
    dispatch(clearUser());
    router.push("/login");
  };

  const filteredBlogs = gridData?.data.filter((blog: Blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  if (isPending) {
    return (
      <div className="flex justify-center items-center">
        <Loader2 />
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full">
      <div className="flex items-center justify-between">
        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-semibold tracking-tight">
          <span>All Blogs</span>
          <LayoutDashboardIcon className="h-8 w-8 opacity-80" />
        </h1>

        {/* Search Bar */}
        <div className="flex flex-row gap-x-4">
          <Input
            placeholder="Search blogs by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs border-black/20 hover:border-black/40 focus:border-black/40"
          />
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs?.map((blog: Blog) => (
          <Card
            key={blog.slug}
            onClick={() => handleSlugChange(blog.slug, blog.id)}
            className="rounded-xl overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="h-40 w-full bg-gray-200">
              <img
                src={`${FILE_PATH}${blog.thumbnail}`}
                alt={blog.title}
                className="h-full w-full object-cover"
              />
            </div>

            <CardHeader>
              <CardTitle className="text-lg font-semibold line-clamp-2">
                {blog.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="text-sm text-gray-600 space-y-1">
              <div
                className="truncate"
                dangerouslySetInnerHTML={{ __html: blog.description }}
              ></div>

              <p>
                <strong>Category:</strong> {blog.category.categoryName}
              </p>
              <p>
                <strong>Date:</strong> {formatDate(blog.publishDate)}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
