"use client"

import { useAddingCategoriesMutation } from "@/app/_services/queries";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isPending } from "@reduxjs/toolkit";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type CategoryForm = {
  categoryName: string;
};

export default function AddNewCategories() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<CategoryForm>();

  const addCategory = useAddingCategoriesMutation()

  const handleFormSubmit = async (data: CategoryForm) => {
    console.log(data);
    addCategory.mutate({category:data.categoryName},{
      onSuccess:(response) => {
        toast.success(response.data.message)
        reset()
      },onError:(error:Error) => {
        const errorMessage = axios.isAxiosError(error) && error.response?.data?.message
          ? (error.response.data.message as string)
          : "An error occurred";
        toast.error(errorMessage)
      }
    })
  };

  return (
    <div className="flex flex-col w-full min-h-screen items-center pt-24 bg-gray-50">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">
        Add New Category
      </h1>

      <Card className="w-full max-w-md mx-auto shadow-2xl transition-all duration-300 hover:shadow-3xl rounded-xl border border-gray-200">
        <CardContent className="p-8 space-y-6">
          <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label
                className="text-sm font-medium text-gray-700"
                htmlFor="name"
              >
                Category Name
              </Label>
              <Input
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                id="name"
                type="text"
                placeholder="e.g., Technology, Lifestyle, Cooking"
                {...register("categoryName", {
                  required: "Please enter the Category Name",
                })}
              />
            </div>
                {errors && <span className="text-red-500">{errors.categoryName?.message}</span>}
            <div className="flex justify-end pt-4 space-x-3">
              <Button
                type="button"
                variant="outline"
                className="px-4 py-2 text-gray-600 border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                className="px-4 py-2 cursor-pointer text-white transition duration-150 shadow-md hover:shadow-lg"
              >
                {addCategory.isPending ? <div className="flex justify-center"><Loader2 className="animate-spin" /></div> : "Save Category"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
