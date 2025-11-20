//@ts-nocheck
"use client";
import { Avatar, TextField, Heading } from "@radix-ui/themes";
import Link from "next/link";
import React, { useState } from "react";

import BulkDataAddBtn from "./Buttons/BulkDataAddBtn";
import { CircleUserRound } from "lucide-react";
import AddCompany from "./Buttons/AddCompany";
import { getUserFromCookies } from "@/helper";

import ThemeButton from "../Buttons/ThemeButton"; 
import SearchInput from "../Search-Input";
import { useUserContext } from "../Contexts/UserContext";
import ProfileDropdown from "../ProfileDropdown";

export default function Header() {
  // const [search, setSearch] = useState("");
  const { userData } = useUserContext();

  return (
<div className="h-15 w-full flex bg-blue-200   justify-between items-center dark:bg-gray-800 sticky top-0 z-50 px-4">
  <Link href="/" className="flex items-center gap-2 pl-5">

      <img src="briefcase.svg" alt="" />
    <Heading className="md:block hidden">JobPilot</Heading>
  </Link>

  <div className="flex gap-5 ">
    <SearchInput />
{/* 
    <div className="pt-2">
      <ThemeButton />
    </div> */}

    <span className="font-medium flex items-center">{userData?.email}</span>

    {userData ? (
      <ProfileDropdown />
    ) : (
      <div className="flex items-center gap-4 text-blue-400 font-bold bg-blue-200 px-2 p-1">
        <Link href={"/login"}>Login</Link>
        <Link href={"/signup"}>Register</Link>
      </div>
    )}

    {/* <BulkDataAddBtn/> */}
  </div>
</div>
  )
}
// import Link from "next/link";
// import { FaBriefcase } from "react-icons/fa";
// import { FaChevronDown } from "react-icons/fa";
// import { FaSearch } from "react-icons/fa";
// import { FaFlag } from "react-icons/fa";

// export default function Header() {
//   return (
//     <header className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4 h-18">

    

//         <div className="flex gap-8 ">

//           <Link href={"/"}>
//             <div className="flex items-center gap-2 ">
//               <img src="briefcase.svg" alt="" />
//               <span className="text-xl font-semibold">Jobpilot</span>
             
//             </div>
//           </Link>

//           <div className="flex items-center border-1 border-[#E4E5E8] rounded-md overflow-hidden w-[350px] gap-2">
//             <div className="flex items-center gap-3 px-2 border-r-1 border-r-[#E4E5E8]">
//               <img
//                 src="https://flagcdn.com/w20/in.png"
//                 alt="India Flag"
//                 className="w-5 h-4"
//               />
//               <span className="text-sm">India</span>
//               <FaChevronDown className="text-[#E4E5E8] text-xs mr-2" />
//             </div>

//             <div className="flex items-center px-2 py-1 flex-1 gap-3">
//              <img src="fi_search.svg" alt="" className="h-4 w-4"/>
//               <input
//                 type="text"
//                 placeholder="Job title, keyword, company"
//                 className="w-full text-sm outline-none h-full"
//               />
//             </div>
//           </div>
//         </div>

     
//         <div className="flex items-center gap-3">

//           <button className="border  text-[#0A65CC] px-4 py-3 rounded-md text-sm font-semibold">
//             Sign In
//           </button>
//           <button className="bg-[#0965CC] text-white px-4 py-3 rounded-md text-sm">
//             Post A Jobs
//           </button>
//         </div>
      
//     </header>
//   );
// }
