//@ts-nocheck
"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { useUserContext } from "./UserContext";
import { toast } from "sonner";

export const SavedJobContext = createContext();

export default function SavedJobContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [savedJobs, setSavedJobs] = useState([]);
  const { userData } = useUserContext();

  useEffect(() => {
    const localData = JSON.parse(localStorage.getItem("savedJobs")) ?? [];
    setSavedJobs(localData);
  }, []);

  useEffect(() => {
    localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  }, [savedJobs]);

  function addToSave(job) {
    if (!userData) {
      toast("Please login first!");
      redirect("/login");
    }
    if (savedJobs.find((favJob) => job.id === favJob.id)) {
      toast("job is already saved");
    } else {
      setSavedJobs((prev) => [...prev, job]);
      toast("Job Saved Successfully!");
    }
  } 

  function removeFromSave(id) {
    console.log("prev", savedJobs);
    setSavedJobs((prev) => prev.filter((job) => job.id !== id));
    toast("Removed from Saved!")
  }


  return (
    <SavedJobContext.Provider value={{ savedJobs, addToSave, removeFromSave }}>
      {children}
    </SavedJobContext.Provider>
  );
}

export function useSavedJobContext() {
  return useContext(SavedJobContext);
}
