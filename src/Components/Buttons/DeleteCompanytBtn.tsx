//@ts-nocheck
"use client";
import { Button } from "@radix-ui/themes";
import { useUserContext } from "../Contexts/UserContext";

export default function DeleteCompanyButton({ id }: { id: string }) {
  const {userData} = useUserContext()
  console.log("i m called")
  async function handleDeleteCompany() {
    const res = await fetch("/api/company/" + id, {
      method: "DELETE",
    });
    
    const data = await res.json();
    console.log("data", data)
    if(data.success){
      alert("Company Deleted Successfully!")
      console.log("vhdsbd")
    }
    alert(data.message);
  }

  if(userData?.company?.id != id){
    return null
  }

  return <Button onClick={handleDeleteCompany}>Delete Company</Button>;
}
