//@ts-nocheck
"use client";

import { useUserContext } from "@/Components/Contexts/UserContext";
import Link from "next/link";
import { redirect } from "next/navigation";
import React, { FormEvent, useState } from "react";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { setUserData } = useUserContext();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const userData = {
      password,
      email,
    };

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_HOST_NAME + "/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json", // Add this header
          },
          body: JSON.stringify(userData),
        }
      );

      if (!res.ok) {
        toast("Server error occurred");
        return;
      }

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        toast("Invalid response from server");
        return;
      }

      const Data = await res.json();
      console.log("res from login", Data);

      if (Data.success) {
        toast(Data.message);
        setUserData(Data.data);
        redirect("/");
      } else {
        toast(Data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      toast("An error occurred during login");
    }
  }
  return (
    <div className="h-screen w-full flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 border-2 p-7 rounded-md shadow-2xl hover:border-blue-700 w-1/3"
      >
        <h1 className="font-bold text-2xl text-center hover:text-blue-700">
          SignIn
        </h1>
        <input
          type="text"
          name="email"
          placeholder="Enter your email.."
          className="border px-2 py-1 h-13 rounded-md hover:border-blue-700"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          name="password"
          placeholder="Enter job password.."
          className="border px-2 py-1 h-13 rounded-md hover:border-blue-700"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* <select
            name="category"
          
            className="border px-1 py-1 rounded-md h-15 text-black  hover:border-blue-700"
          >
            <option value="random" className="text-black">Random</option>
            <option value="IT" className="text-black">IT</option>
            <option value="design" className="text-black">Design</option>
            <option value="software" className="text-black">Software</option>
          </select> */}
        <button
          type="submit"
          className="bg-blue-400 text-white px-2 py-1 mt-10 h-13 rounded-md hover:border-blue-900 hover:bg-blue-700"
        >
          Submit
        </button>
        <p>
          Doesn't have account?{" "}
          <Link href="/signup" className="text-blue-500 hover:underline">
            SignUp
          </Link>
        </p>
      </form>
    </div>
  );
}
