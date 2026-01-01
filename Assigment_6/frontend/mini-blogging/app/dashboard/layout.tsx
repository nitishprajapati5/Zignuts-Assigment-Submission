"use client";

import React from "react";
import DashboardSidebar from "./_components/Sidebar";
import { useMediaQuery } from "./_components/hooks/useMediaQuery";
import { SlugProvider } from "../_Providers/SlugProvider";
import { useRouter } from "next/navigation";
import { useAppSelector } from "../_store/hook";
import { getUser } from "../_store/userSlice";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [open, setOpen] = React.useState(true);
  const router = useRouter();
  const user = useAppSelector(getUser);

  
  console.log("User in DashboardLayout:", user?.isAdmin);

  // if (!user?.email || !user?.isAdmin || user === null || user === undefined || user.email === "") {
  //   //router.push("/login");
  //   return null; 
  // }

  React.useEffect(() => {

    if(user?.email && !user?.isAdmin){
      router.push("/login");
    }

    if (user?.isAdmin) {
      if (isMobile) setOpen(false);
      else setOpen(true);
    }
  }, [isMobile, user?.isAdmin]);

  return (
    <div className="h-screen w-full flex bg-white">
     
      {user?.isAdmin && (
        <div
          className={`
            ${open ? "translate-x-0" : "-translate-x-full"}
            ${isMobile ? "fixed z-50" : "relative"}
            top-0 left-0 h-screen transition-transform duration-300
          `}
        >
          <DashboardSidebar open={open} setOpen={setOpen} />
        </div>
      )}

      <div
        className={`
          flex-1 w-full min-h-screen overflow-y-auto 
          transition-all duration-300
        `}
      >
        <div className="w-full px-8 py-8">
          <SlugProvider>{children}</SlugProvider>
        </div>
      </div>

     
      {isMobile && open && user?.isAdmin && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}