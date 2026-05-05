"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { HomeIcon, UsersIcon, FileTextIcon, ShieldIcon, LogOutIcon } from "@/components/ui/Icons";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  
  const navItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: <HomeIcon className="w-5 h-5" /> },
    { name: "Registered Users", href: "/admin/submissions", icon: <UsersIcon className="w-5 h-5" /> },
    { name: "User Responses", href: "/admin/responses", icon: <FileTextIcon className="w-5 h-5" /> },
    { name: "Commodities", href: "#", icon: <ShieldIcon className="w-5 h-5" /> },
    { name: "Settings", href: "#", icon: <ShieldIcon className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-[260px] h-screen bg-white text-black flex flex-col border-r border-gray-200 shrink-0">
      <div className="px-6 py-6 border-b border-gray-200">
        <div className="text-[22px] font-bold text-black tracking-tight">Water Mark</div>
      </div>

      <nav className="flex flex-col gap-1 px-4 py-6">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.name === "Registered Users" && pathname?.includes("/admin/submissions"));
          return (
            <a key={item.name} href={item.href} className="no-underline">
              <div
                className={`w-full rounded-md px-4 py-3 flex items-center gap-4 transition-colors ${
                  isActive
                    ? "bg-black text-white"
                    : "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-black"
                }`}
              >
                {React.cloneElement(item.icon as any, {
                  className: `w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`,
                })}
                <span className="font-semibold text-[15px]">{item.name}</span>
              </div>
            </a>
          );
        })}
      </nav>

      <div className="mt-auto px-4 py-6 border-t border-gray-200">
        <button
          onClick={() => {
            fetch("/api/admin/logout", { method: "POST" }).then(() => {
              window.location.href = "/admin/login";
            });
          }}
          className="w-full bg-[#fdf2f2] hover:bg-[#fce8e8] text-red-600 rounded-md py-3 font-semibold flex items-center gap-3 px-4 transition-colors border-none cursor-pointer"
        >
          <LogOutIcon className="w-5 h-5" />
          <span className="text-[15px]">Logout</span>
        </button>
      </div>
    </aside>
  );
};
