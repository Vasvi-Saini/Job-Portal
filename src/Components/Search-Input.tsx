"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function SearchInput() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [input, setInput] = useState(query);

  // const router = useRouter()

  // function handleKeyDown(e){
  //   if(e.key === "Enter"){
  //     router.push("/search?q=" + input)
  //   }
  // }

  return (
    <form action={"/search"} method="GET" className="w-full  flex items-center">
      {/* <TextField.Root placeholder="Search the for your dream job.." className="flex justify-center items-center ">
        <TextField.Slot>
          <Search height="20" width="20"/>
        </TextField.Slot>
      </TextField.Root> */}
      <label className="flex items-center gap-2  p-2 flex-1 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
        <svg
          className="h-5 w-5 text-gray-400 dark:text-gray-300"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <g
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2.5"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.3-4.3"></path>
          </g>
        </svg>
        <input
          id="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="search"
          placeholder="Search for Jobs..."
          className="w-full bg-transparent outline-none text-sm text-gray-700 dark:text-whiteplaceholder-gray-400 dark:placeholder-gray-500"
          name="q"
        />
      </label>
    </form>
  );
}
