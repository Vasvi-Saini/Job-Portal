//@ts-nocheck
"use client";
import React, { useState } from "react";
import { Job } from "../../../generated/prisma";
import { redirect, useRouter } from "next/navigation";
import { toast } from "sonner";

export default function AddJobPage() {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobSalary, setJobSalary] = useState("");
  const [jobType, setJobType] = useState(""); //onsite-> model m daldiya default

  const [jobCategory, setJobCategory] = useState(""); //fulltime

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const salaryNum = Number.parseInt(jobSalary); //salary string ki form m aari h toh convert it into a number parseint string ko number m convert krdeti h

    const data: Openings = {
      // jo obj send krana h db m vo obj build krlete h    Job likhdene s suggestons aane lgene ,Job hmne DB m define kiya h model m
      title: jobTitle,
      description: jobDescription,
      salary: salaryNum,
      job_type: jobCategory,
      employment_type: jobType,
      location: jobLocation,
    };

    const res = await fetch("/api/job", {
      // job add krne wali api
      // job saving wala kaam iss path p hoga
      method: "POST", // SINCE YHASE KUCH DATA BHEJRE H
      body: JSON.stringify(data), // data direct nhi bhejskte string pki form m hi bhejskte h
    });

    // console.log("fetched response", res);
    const resData = await res.json();

    if (resData.success) {
      toast("Job created successfullyyy!!");
      setJobTitle("");
      setJobDescription("");
      setJobLocation("");
      setJobSalary("");
      setJobType("");
      setJobCategory("");
      router.push("/");
    } else {
      console.log(resData.message);
      if (resData.message.includes("Argument `company` is missing.")) {
        // alert("Create commpany to add job");
       toast("Create commpany to add job");
        redirect("/");
      }
    }
    setLoading(false);
  }

  return (
    <div className="max-w-xl mx-auto bg-zinc-900 text-white p-6 rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Add a new Job</h2>

      <form className="space-y-4">
        {/* Job Title */}
        <div>
          <label className="block font-medium">Job Title</label>
          <input
            type="text"
            placeholder="Job Title"
            className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
          />
        </div>

        {/* Job Description */}
        <div>
          <label className="block font-medium">Job Description</label>
          <textarea
            placeholder="Job Description"
            className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded h-24"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>

        {/* Job Location and Salary */}
        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block font-medium">Job Location</label>
            <input
              type="text"
              placeholder="Job Location"
              className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded"
              value={jobLocation}
              onChange={(e) => setJobLocation(e.target.value)}
            />
          </div>
          <div className="w-1/2">
            <label className="block font-medium">
              Job Salary <span className="font-bold">(in lakhs)</span>
            </label>
            <input
              type="number"
              placeholder="Job Salary"
              className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded"
              value={jobSalary}
              onChange={(e) => setJobSalary(e.target.value)}
            />
          </div>
        </div>

        {/* Employment Type */}
        <div>
          <label className="block font-medium">Employment Type</label>
          <select
            className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
          >
            <option>Select Job Type</option>
            <option value={"FullTime"}>Full-time</option>
            <option value={"PartTime"}>Part-time</option>
            <option value={"Internship"}>Internship</option>
          </select>
        </div>

        {/* Job Type */}
        <div>
          <label className="block font-medium">Job Type</label>
          <select
            className="w-full mt-1 p-2 bg-zinc-800 border border-zinc-700 rounded"
            value={jobCategory}
            onChange={(e) => setJobCategory(e.target.value)}
          >
            <option>Select Job Category</option>

            <option value={"Remote"}>Remote</option>
            <option value={"Onsite"}>Onsite</option>
          </select>
        </div>

        {/* Add Job Button */}
        <button // jb loading true hogi tb button disabled hoga
          type="submit"
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          Add Job
        </button>
      </form>
    </div>
  );
}
