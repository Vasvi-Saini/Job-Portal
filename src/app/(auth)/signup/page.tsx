//@ts-nocheck
"use client";
import { useUserContext } from "@/Components/Contexts/UserContext";
import Link from "next/link";
import { useRouter } from "next/navigation";

import React, { FormEvent, useState } from "react";
import { User } from "../../../../generated/prisma";
import { toast } from "sonner";

export default function Signuppage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();
  const { setUserData } = useUserContext();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const user = {
      email,
      password,
    };

    const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/signup", {
      method: "POST",
      body: JSON.stringify(user),
    });

    const data = await res.json();

    if (data.success) {
      toast(data.message);
      setUserData(data?.data);
      router.push("/");
    } else {
      toast(data.message);
    }
    // client side error handling
  }

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 border-2 p-7 rounded-md shadow-2xl hover:border-blue-700 w-1/3"
      >
        <h1 className="font-bold text-2xl text-center hover:text-blue-700">
          SignUp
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
          Already have an account?
          <Link href="/login" className="text-blue-500 hover:underline">
            {" "}
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
