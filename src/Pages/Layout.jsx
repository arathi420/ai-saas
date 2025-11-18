import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";

export default function Layout() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-[#F4F7FB] p-6 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}
