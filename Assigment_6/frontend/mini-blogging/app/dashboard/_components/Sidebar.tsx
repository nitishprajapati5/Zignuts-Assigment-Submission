"use client";

import React from "react";
import {
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  LogOut,
  CirclePlus,
  RssIcon,
  FilePlus2Icon,
} from "lucide-react";

import { useMediaQuery } from "./hooks/useMediaQuery";
import { useAppDispatch, useAppSelector } from "@/app/_store/hook";
import Link from "next/link";
import { clearUser } from "@/app/_store/userSlice";

export default function DashboardSidebar({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (state: boolean) => void;
}) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const userDetails = useAppSelector((state) => state.user.data);

  React.useEffect(() => {
    if (isMobile) setOpen(false);
  }, [isMobile, setOpen]);
  const dispatch = useAppDispatch();
  const handleLogout = () => {
    dispatch(clearUser());
  };

  const Menus = [
    { title: "All Blogs", icon: LayoutDashboard, link: "/dashboard" },
    { title: "Add New Blog", icon: RssIcon, link: "/dashboard/add-blog" },
    {
      title: "Add New Categories",
      icon: CirclePlus,
      gap: true,
      link: "/dashboard/add-new-categories",
    },
    {
      title: "All Categories",
      icon: FilePlus2Icon,
      link: "/dashboard/all-categories",
    },
  ];

  return (
    <div className="flex">
      <div
        className={`${
          open ? "w-64" : "w-20"
        } duration-300 h-screen p-5 pt-8 relative bg-blue-200`}
      >
        {/* Toggle Button */}
        <button
          className="absolute -right-8 top-9 bg-white shadow-md border rounded-full w-7 h-7 flex items-center justify-center"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4 animate-bounce" />
          )}
        </button>

        {/* Logo */}
        <div className="flex gap-x-4 items-center">
          <div
            className={`w-10 h-10 bg-black rounded-full flex items-center justify-center text-white font-bold`}
          >
            {userDetails?.name?.charAt(0).toUpperCase()}
          </div>

          <h1
            className={`text-black origin-left font-medium text-xl duration-200 ${
              !open && "scale-0"
            }`}
          >
            {userDetails?.name}
          </h1>
        </div>

        {/* Menu */}
        <ul className="pt-6">
          {Menus.map((Menu, index) => {
            const Icon = Menu.icon;

            return (
              <li
                key={index}
                className={`flex rounded-md p-2 hover:scale-[1.02] cursor-pointer hover:bg-white/40 text-black text-sm items-center gap-x-4
                ${Menu.gap ? "mt-9" : "mt-2"}`}
              >
                {Menu.title === "Logout" ? (
                  <>
                    <Link
                      href=""
                      className="flex items-center gap-x-4 w-full"
                      onClick={() => handleLogout()}
                    >
                      <Icon size={20} />

                      {/* Hide text when collapsed */}
                      <span
                        className={`${
                          !open && "hidden"
                        } origin-left duration-200 font-semibold`}
                      >
                        {Menu.title}
                      </span>
                    </Link>
                  </>
                ) : (
                  <Link
                    href={Menu.link}
                    className="flex items-center gap-x-4 w-full"
                  >
                    <Icon size={20} />

                    {/* Hide text when collapsed */}
                    <span
                      className={`${
                        !open && "hidden"
                      } origin-left duration-200 font-semibold`}
                    >
                      {Menu.title}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
