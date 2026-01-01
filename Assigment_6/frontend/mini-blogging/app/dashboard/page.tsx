"use client";
import { useState } from "react";
import DashboardGrid from "./_components/DashboardGrid";
import { useAppSelector } from "../_store/hook";
import { getUser } from "../_store/userSlice";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [blog, setBlogId] = useState<string>("");
  const user = useAppSelector(getUser);
  
  if (user === null) {
    router.push("/login");
  }
  return <DashboardGrid />;
}
