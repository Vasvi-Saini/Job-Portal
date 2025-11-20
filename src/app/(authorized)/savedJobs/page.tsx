//@ts-nocheck
"use client";
import JobCard from "@/Components/Cards/JobCard";
import { useSavedJobContext } from "@/Components/Contexts/SavedJobContext";

export default function savedJobs() {
  const { savedJobs, setSavedJobes } = useSavedJobContext();
  console.log("jobs saved", savedJobs);
  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6 text-center ">Saved Jobs ❤️</h1>
      {savedJobs.length > 0 ? (
        <div className="grid  md:grid-cols-2 lg:grid-cols-3 gap-5 p-5 ">
          {savedJobs.map((job) => (
            <JobCard key={job.job_id} job={job} isSavedPage />
          ))}
        </div>
      ) : (
        <p>No Job Found</p>
      )}
    </div>
  );
}
