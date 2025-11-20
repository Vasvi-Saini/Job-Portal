// import React from "react";
// import { searchedJobs } from "@/constants";
// import { Avatar, Button } from "@radix-ui/themes";
// import Link from "next/link";
// import EditDeleteJob from "@/Components/Buttons/EditDeleteJob";
// import JobApplyButton from "@/Components/Buttons/JobApplyButton";
// import ViewJobApplicantsBtn from "@/Components/Buttons/ViewJobApplicantsBtn";
// import { PrismaClient } from "../../../../../generated/prisma";
// import prismaClient from "@/app/services/prisma";
// import { getUserFromCookies } from "@/helper";
// import JobApplyDeleteBtn from "@/Components/Buttons/JobApplyDeleteBtn";
// import { Param } from "@/lib/types";

// export default async function Jobid({ params }: { params: Param }) {
//   const user = getUserFromCookies();
//   let id = params.id;
//   id = decodeURIComponent(id);

//   // console.log(id);
//   // let job = searchedJobs.find((JOB) => JOB.job_id === id);
//   // console.log("the clicked job is", job);

//   const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/job/" + id);
//   const data = await res.json();

//   const job = data.data;

//   if (!job) {
//     return <p className="text-xl text-red-500 p-4">Job Not found</p>;
//   }

//   let userHasApplied = false;

//   const application = await prismaClient.application.findMany({
//     where: {
//       job_id: id, // id aai params s
//       user_id: user.id, // mera user aya getUserFromCookies s age dono match hogye toh mne apply kiya hua h
//     },
//   });
//   if (application.length > 0) userHasApplied = true;

//   return (
//     <div className="w-full h-full lg:p-5 md:p-10 p-5 flex flex-col items-center gap-6">
//       <h1 className="text-4xl font-bold p-5 text-center">JOB DETAIL PAGE</h1>
//       <div className="w-full border border-gray-100 shadow-2xl hover:shadow-amber-500 px-10 py-5  rounded-md ">
//         <div className="flex items-center gap-3">
//           <Avatar
//             src={job.employer_logo}
//             fallback={job?.company?.name?.[0] || "A"}
//             className="w-10 h-10 rounded-md border border-gray-300 dark:border-zinc-600 "
//           />
//           <Link
//             href={"/group/company/" + job?.company?.id}
//             className="text-sm text-gray-700 dark:text-gray-300 font-medium hover:underline"
//           >
//             {job?.company?.name}
//           </Link>
//           <div>
//             {job.employer_website ? (
//               <Link
//                 href={job.employer_website}
//                 target="_blank"
//                 className="italic text-blue-400 hover:underline text-sm "
//               >
//                 Visit
//               </Link>
//             ) : (
//               <span></span>
//             )}
//           </div>
//         </div>
//         <h1 className="text-3xl font-bold text-gray-800 mb-2 mt-5">
//           {job.title}
//         </h1>

//         <div className="gap-5 flex flex-wrap mt-5">
//           {/* <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full ">
//             {job.employment_type_text}
//           </span> */}
//           <span className="italic text-blue-500">{job.location}</span>
//           <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full italic">
//             {job.job_is_remote ? "Remote" : "Onsite"}
//           </span>
//           <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full italic">
//             Posted today
//           </span>
//         </div>

//         <div className="mb-6">
//           <h2 className="text-xl font-semibold m-2 text-gray-800">
//             Job Description : {job.description}
//           </h2>
//           {/* <p></p> */}
//           {/* <Link
//             href={job.job_google_link} */}
//           {/* className="text-blue-500 mt-2 inline-block" */}
//           {/* > */}
//           {/* Read full description */}
//           {/* </Link> */}
//         </div>
//         <div className="flex gap-5 flex-wrap">
//           <EditDeleteJob job={job} />
//           {/* {userHasApplied ? <Button>Delete Application</Button>  : <JobApplyButton job={job} />} */}
//           <JobApplyDeleteBtn job={job} hasApplied={userHasApplied} />
//           <ViewJobApplicantsBtn job={job} />
//         </div>

//         {/* <div>
//           <h2 className="text-xl font-semibold mb-2 ">
//             Qualifications
//           </h2>
//           <ul className="list-disc list-inside space-y-1">
//             {job.job_highlights.Qualifications.slice(0, 5).map((q, index) => (
//               <li key={index}>{q}</li>
//             ))}
//           </ul>
//         </div> */}

//         {/* <div className="mt-6"> */}
//         {/* <Link
//             href={job?.job_apply_link}
//             target="_blank"
//             className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
//           > */}
//         {/* Apply Now */}
//         {/* </Link> */}
//         {/* </div> */}
//       </div>
//     </div>
//   );
// }

import prismaClient from "@/app/services/prisma";
import EditDeleteJob from "@/Components/Buttons/EditDeleteJob";
import JobApplyDeleteBtn from "@/Components/Buttons/JobApplyDeleteBtn";
import ViewJobApplicantsBtn from "@/Components/Buttons/ViewJobApplicantsBtn";
import { getUserFromCookies } from "@/helper";
import { JobWithCompany, JobWithCompanyWithJobs, Param } from "@/lib/types";
import {
  Bookmark,
  Clock,
  Facebook,
  GraduationCap,
  IndianRupee,
  Layers,
  Link2,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
} from "lucide-react";
import { Openings } from "../../../../../generated/prisma";
import JobCard from "@/Components/Cards/JobCard";
import AddToSave from "@/Components/Buttons/AddToSave";

export default async function JobDetailPage({ params }: { params: Param }) {
  const user = await getUserFromCookies();
  let { id } = await params;
  id = decodeURIComponent(id);

  const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/job/" + id);
  const data = await res.json();
  const job: JobWithCompanyWithJobs = data.data;

  if (!job) {
    return <p className="text-xl text-red-500 p-4">Job Not found</p>;
  }

  let userHasApplied = false;

  const application = await prismaClient.application.findMany({
    where: {
      job_id: id, // id aai params s
      user_id: user?.id, // mera user aya getUserFromCookies s agr dono match hogye toh mne apply kiya hua h
    },
  });
  if (application.length > 0) userHasApplied = true;

  const getTypeColor = (type: string) => {
    switch (type) {
      case "FULL-TIME":
        return "bg-green-300";
      case "PART-TIME":
        return "bg-yellow-500";
      case "INTERNSHIP":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                    {job?.company?.name[0].toUpperCase()}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">
                      {job.title}
                    </h1>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-gray-600">
                        at {job.company.name}
                      </span>
                      <span
                        className={`${getTypeColor(
                          job.employment_type
                        )} text-white px-3 py-1 rounded text-xs font-medium`}
                      >
                        {job?.employment_type}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <AddToSave job={job} />
                  <EditDeleteJob job={job} />
                  <JobApplyDeleteBtn job={job} hasApplied={userHasApplied} />
                  <ViewJobApplicantsBtn job={job} />
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Job Description
                </h2>
                <div className="text-gray-600 leading-relaxed space-y-4">
                  <p>{job.description}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="text-center mb-4">
                <p className="text-gray-600 text-sm mb-2">Salary (Lakhs)</p>
                <p className="text-green-600 text-2xl font-bold mb-1">
                  {job.salary}
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 pt-4 border-t border-gray-100">
                <MapPin className="w-5 h-5 text-gray-400" />
                <div className="text-center">
                  <p className="text-gray-600 text-sm">Job Location</p>
                  <p className="text-gray-900 font-medium">{job.location}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Job Overview
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Layers className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">
                      Job Type:
                    </p>
                    <p className="text-gray-900 font-medium">{job.job_type}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <IndianRupee className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">
                      Salary Range:
                    </p>
                    <p className="text-gray-900 font-medium">
                      {job.salary + " - " + 2 * job.salary} per annum
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">
                      Employment Type:
                    </p>
                    <p className="text-gray-900 font-medium">
                      {job?.employment_type}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase mb-1">
                      Education:
                    </p>
                    <p className="text-gray-900 font-medium">
                      {job.employment_type == "FullTime"
                        ? "Graduated"
                        : "Students or Graduates"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Share this job:
              </h3>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 text-sm">
                  <Link2 className="w-4 h-4" />
                  Copy Links
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Linkedin className="w-5 h-5 text-blue-600" />
                </button>
                <button className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700">
                  <Facebook className="w-5 h-5 text-white" />
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Twitter className="w-5 h-5 text-blue-400" />
                </button>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <Mail className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {job?.company?.jobs?.length ? (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              More Jobs by this Company
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {job?.company?.jobs?.map((job) => (
                <JobCard key={job?.id} job={job as JobWithCompanyWithJobs} />
              ))}
            </div>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
