//@ts-nocheck
"use client"
import React, { createContext, useContext, useState } from 'react'
const JobFilterContext = createContext(null);

export default function JobFilterProvider({children}) {
    const [employmentType, setEmploymentType] = useState("0");  // 1 is All
    const [jobType, setJobType] = useState("-1");  // 0 is All

  return (

      <JobFilterContext.Provider value={{employmentType, setEmploymentType, jobType, setJobType}}>
        {children}
      </JobFilterContext.Provider>
  )
}

export function useFilterContext(){
    return useContext(JobFilterContext);
}
