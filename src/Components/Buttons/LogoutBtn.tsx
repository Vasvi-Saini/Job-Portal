"use client";

import { redirect } from "next/navigation";
import React from "react";
import { toast } from "sonner";

export default function LogoutBtn() {
  async function handleLogout() {
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_HOST_NAME + "/api/logout",
        {
          method: "DELETE",
        }
      );

      if (res.redirected) {
        toast("Logged Out Successfully!");
        window.location.href = "/";
      }
    } catch (err: any) {
      toast("Something went wrong");
      console.log(err.message);
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition"
    >
      Logout
    </button>
  );
}
