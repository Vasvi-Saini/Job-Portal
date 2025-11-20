'use client'

import Image from "next/image";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/Components/ui/select";
import { Separator } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function HomeSearchBar() {
  const [input, setInput] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  function handleSubmit(e: FormEvent){ 
    e.preventDefault();
    router.push(`/search?q=${input}&loc=${location}`);
    // console.log("i m clicked") 
  } 

  return (
    <form
      onSubmit={handleSubmit}
      className="flex shadow rounded-md bg-white p-2 items-center justify-between w-full "
    >
      <div className="flex gap-3 flex-1 justify-between px-4">
        <label htmlFor="" className="flex gap-3  w-[48%]">
          <Image
            src={"/fi_search.svg"}
            height={25}
            width={25}
            alt="search-icon"
          />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            
            className=" border-none outline-none"
            placeholder="Job title, keyword.."
          />
        </label>

        <Separator orientation={"vertical"} size={"2"} />

        <label htmlFor="" className="flex w-[44%] ">
          <Image
            src={"/fi_map-pin.svg"}
            height={23}
            width={23}
            alt="search-icon"
          />
           <Select onValueChange={(val) => setLocation(val)}>
            <SelectTrigger className="border-none shadow-none outline-none w-full">
              <SelectValue placeholder="Work Location" />
            </SelectTrigger>
            <SelectContent className="bg-white text-black">
              <SelectGroup>
                <SelectItem value="All">All</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="On-site">On-site</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          
          
          
        </label>
      </div>
      <button
      type="submit"
        
        className="bg-[#0965CC] text-white px-8 py-4 font-semibold rounded-md cursor-pointer"
      >
        Find Job
      </button>
    </form>

    //    <form
    //       action=""
    //       className="mt-5 flex  rounded-lg overflow-hidden px-5 py-2 bg-white shadow-md"
    //     >
    //       <div className="gap-3 flex">
    //         <img src="fi_search.svg" alt="" height={3} width={25}/>
    //         <input
    //           type="text"
    //           placeholder="Job title, keyword.."
    //           className=" outline-none border-r border-[#E4E5E8]  "
    //         />
    //       </div>

    //       {/* Location input */}
    //       <div className="flex items-center px-3 ">
    //         <img src="fi_map-pin.svg" alt="" />
    //         <input
    //           type="text"
    //           placeholder="Your location"
    //           className="ml-2 outline-none text-sm"
    //         />
    //       </div>

    //       {/* Button */}
    //       <button className="bg-[#0965CC] text-white px-5 py-4  rounded-md">
    //         Find Job
    //       </button>
    //     </form>
  );
}
