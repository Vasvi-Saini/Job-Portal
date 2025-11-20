"use client";
import { UserWithCompany } from "@/lib/types";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";



export const userContext = createContext<{
  userData?: UserWithCompany;
  setUserData?: (value: UserWithCompany) => void
}>({})

export default function UserContextProvider({ children} : {children : ReactNode}) {

  const [userData, setUserData] = useState<UserWithCompany | null | undefined>(null);

   
  useEffect(() => {
    async function getData() {
      const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/current-user");
      const data = await res.json();
      data.success && setUserData(data.data);
    }
    getData();
  }, []);

  return (
    <userContext.Provider value={{ userData, setUserData }}>{children}</userContext.Provider>
  );
}

export function useUserContext() {
  return useContext(userContext);
}