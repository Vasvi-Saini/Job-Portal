import JobFilterProvider from "@/Components/Contexts/JobFilterContext";
import FilterBar from "@/Components/Filterbar";
import React, { ReactNode } from "react";

export default function Layout({ children } : { children : ReactNode}) {
  return (
    <JobFilterProvider>
      <div className="md:flex w-full py-8 px-6 justify-between min-h-fit ">
        <div className="w-[25%] h-full sticky top-18">
       
          <FilterBar />
        </div>
        <div className="w-[70%] h-fit">{children}</div>
      </div>
    </JobFilterProvider>
  );
}
