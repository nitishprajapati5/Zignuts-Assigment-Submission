import BlogForm from "./_components/BlogForm";
import PreviewFile from "./_components/PreviewFile";

export default function AddBlog() {
  return (
    <div className="flex flex-col w-full justify-center items-center text-2xl font-semibold">
        <div className="w-full flex flex-row ">
            <BlogForm />
        </div>
    </div>
  );
}
