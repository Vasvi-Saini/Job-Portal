"use client";
import { getUserFromCookies } from "@/helper";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CircleUserRound } from "lucide-react";
import Link from "next/link";
import AddCompany from "./Buttons/AddCompany";
import { Button } from "@radix-ui/themes";
import { useUserContext } from "./Contexts/UserContext";
import LogoutBtn from "./Buttons/LogoutBtn";

export default function ProfileDropdown() {
  const { userData } = useUserContext();  
  console.log("user ka data", userData);


  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="outline-none p-1 hover:opacity-80 transition">
          <CircleUserRound size={30} className="text-white" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        className="bg-white dark:bg-gray-900 text-black dark:text-white p-2 rounded-md shadow-xl w-48 mt-2 z-50"
        sideOffset={8}
        align="end"
      >  
        <DropdownMenu.Item asChild>

          {userData?.company ?  <Link href="/group/addJob">
            <button className="w-full text-left px-3 py-2 rounded hover:bg-blue-500 hover:text-white transition font-medium">
              Add a new Job
              {/* Add new company */}
            </button>
          </Link> 
          : ""
          }
          
        </DropdownMenu.Item>

        <DropdownMenu.Item asChild>
          <Link href="/savedJobs">
            <button className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              Saved Jobs❤️
            </button>
          </Link>
        </DropdownMenu.Item>

        <DropdownMenu.Item asChild>
          <Link href="/group/applied-jobs">
            <button className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              Applied Jobs❤️
            </button>
          </Link>
        </DropdownMenu.Item>

        <DropdownMenu.Item asChild>
          <Link href="/group/company">
            <button className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              Companies
            </button>
          </Link>
        </DropdownMenu.Item>

        <DropdownMenu.Item asChild>
          
          <LogoutBtn />
        </DropdownMenu.Item>

        <DropdownMenu.Separator className="my-1 h-px bg-gray-200 dark:bg-gray-700" />
     
        <DropdownMenu.Item asChild>
          {!userData?.company ? (
            <AddCompany />
          ) : (
            <Link href={"/group/company/" + userData?.company?.id}>
              <Button>View Company</Button>
            </Link> 
          )}
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
