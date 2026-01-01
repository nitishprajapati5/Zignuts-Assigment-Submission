"use client";
import { useLoginQuery } from "@/app/_services/queries";
import { LoginForm } from "@/types";
import { ArrowRightIcon, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/app/_store/hook";
import { setUser } from "@/app/_store/userSlice";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();

  const loginUser = useLoginQuery();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const SubmitForm = (data: LoginForm) => {
    console.log(data);
    const email = data.username;
    const password = data.password;
    loginUser.mutate(
      { email, password },
      {
        onSuccess(data) {
          console.log("Login Successful", data);
          const user = data?.data?.data;
          if (user) {
            dispatch(setUser({ data: user }));
            router.push("/dashboard");
          } else {
            console.error("Login response did not include user data", data);
          }
        },
        onError(error) {
          console.log("Login Failed", error);
        },
      }
    );
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-slate-100">
      <div className="flex flex-col w-full max-w-md px-6 py-6 bg-white rounded-md shadow-lg">
        <h2 className="flex font-bold text-sm mb-4">
          Please Login Yourself
          <ArrowRightIcon className="animate-bounce ml-2" size={18} />
        </h2>

        <form
          onSubmit={handleSubmit(SubmitForm)}
          className="flex flex-col gap-4 w-full"
        >
          <div>
            <label className="block font-bold mb-1 text-sm">Username</label>
            <input
              {...register("username", {
                required: "Please enter your username",
              })}
              placeholder="Enter your username"
              type="text"
              className="w-full text-sm px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.username && (
              <span className="text-red-500">{errors.username.message}</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold mb-1">Password</label>
            <input
              {...register("password", {
                required: "Please enter your password",
              })}
              placeholder="Enter your password"
              type="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <span className="text-red-500">{errors.password.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button className="w-full font-bold text-sm bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
              {loginUser.isPending ? (
                <div className=" animate-spin flex justify-center">
                  <Loader2 />
                </div>
              ) : (
                "Submit"
              )}
            </button>
            <button className="w-full font-bold text-sm bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
              <a href="/register">Register</a>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
