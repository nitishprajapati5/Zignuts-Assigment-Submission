"use client";
import { useRegistrationMutation } from "@/app/_services/queries";
import { RegisterForm } from "@/types";
import { ArrowRightIcon, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/app/_store/hook";
import { setUser } from "@/app/_store/userSlice";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>();
  const router = useRouter();
  const useRegistration = useRegistrationMutation();
  const dispatch = useAppDispatch();
  const SubmitForm = (data: RegisterForm) => {
    console.log(data);

    useRegistration.mutate(
      { email: data.username, name: data.name, password: data.password },
      {
        onSuccess: (response) => {
          console.log("Registration Successful:", response);
          if (response.data) {
            dispatch(setUser({ data: response.data.data }));
          }
          router.push("/dashboard");
        },
        onError: (error) => {
          console.error("Registration Failed:", error);
        },
      }
    );
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-slate-100">
      <div className="flex flex-col w-full max-w-md px-6 py-6 bg-white rounded-md shadow-lg">
        <h2 className="flex font-bold text-sm mb-4">
          Please Register Yourself
          <ArrowRightIcon className="animate-bounce ml-2" size={18} />
        </h2>

        <form
          onSubmit={handleSubmit(SubmitForm)}
          className="flex flex-col gap-4 w-full"
        >
          <div>
            <label className="block mb-1 text-sm font-bold">Name</label>
            <input
              {...register("name", { required: "Please enter your Name" })}
              placeholder="Enter your name"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.name && (
              <span className="text-red-500">{errors.name.message}</span>
            )}
          </div>

          <div>
            <label className="block font-bold mb-1 text-sm">Username</label>
            <input
              {...register("username", {
                required: "Please enter your username",
              })}
              placeholder="Enter your username"
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              {useRegistration.isPending ? (
                <div className=" animate-spin flex justify-center">
                  <Loader2 />
                </div>
              ) : (
                "Submit"
              )}
            </button>
            <button className="w-full font-bold text-sm bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
              <a href="/login">Login</a>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
