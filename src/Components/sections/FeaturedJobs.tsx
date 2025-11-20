import Image from "next/image";
import Link from "next/link";
import React from "react";
import JobCard from "../Cards/JobCard";
import { JobWithCompanyWithJobs } from "@/lib/types";

export default async function FeaturedJobs() {
  try {
    const res = await fetch(process.env.HOST_NAME + "/api/job", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch jobs");
    }

    const data = await res.json();
    const jobs = data.jobs as JobWithCompanyWithJobs[];
    console.log(jobs);

    return (
      <section className="w-[75%] flex flex-col gap-8 bg-white py-20">
        <div className="flex justify-between">
          <h1 className="text-4xl font-medium">Featured Job</h1>
          <button className="flex gap-3 px-3 py-2 border-1 border-[#E7F0FA]">
            <Link href={"/search"} className="text-[#0A65CC]">
              View All
            </Link>
            <Image
              src={"/right-arrow.svg"}
              width={20}
              height={20}
              alt="arrow"
            />
          </button>
        </div>
        <div className="grid grid-cols-3 h-fit gap-6">
          {jobs && jobs.length > 0 ? (
            jobs.slice(0, 6).map((job) => <JobCard key={job.id} job={job} />)
          ) : (
            <p className="col-span-3 text-center text-gray-500">
              No jobs available
            </p>
          )}
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error loading featured jobs:", error);
    return (
      <section className="w-[75%] flex flex-col gap-8 bg-white py-20">
        <p className="text-center text-red-500">Failed to load jobs</p>
      </section>
    );
  }
}
