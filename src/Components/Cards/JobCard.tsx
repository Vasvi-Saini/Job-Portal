"use client";
import { Button } from "@radix-ui/themes";
import Link from "next/link";

// type Job = {
//     job_id : string,
//     job_title : string,
//    employer_logo : string,
//     employer_website : string,
//     job_id : string,
// }

import Image from "next/image";
import ViewJobApplicantsBtn from "../Buttons/ViewJobApplicantsBtn";
import { useUserContext } from "../Contexts/UserContext";
import { JobWithCompanyWithJobs, Param } from "@/lib/types";
import JobApplyDeleteBtn from "../Buttons/JobApplyDeleteBtn";
import { redirect } from "next/navigation";
import AddToSave from "../Buttons/AddToSave";
import RemoveFromSaved from "../Buttons/RemoveFromSaved";

export default function JobCard({
  job,
  isAppliedJobsPage = false,
  isSavedPage = false,
}: {
  job: JobWithCompanyWithJobs;
  isAppliedJobsPage?: boolean;
  isSavedPage?: boolean;
}) {
  const { userData } = useUserContext();
  console.log("job", job);

  //( { job,formSearch = false,}: {job: Openings; formSearch?: boolean;})
  // const truncatedDescription = job.description
  //   ? job.description.length > 250
  //     ? job.description.slice(0, 250) + "..."
  //     : job.description
  //   : "";

  // const truncatedTitle = job.title
  //   ? job.title.length > 30
  //     ? job.title.slice(0, 30) + "..."
  //     : job.title
  //   : "";

  // // const remoteOrOnsite = job_is_remote === true ? "Remote" : "On-site";
  // const remoteOrOnsite = job.job_type === "Remote" ? "Remote" : "On-site";

  // const [isSaved, setIsSaved] = useState(false);

  // function handleSave() {
  //   if (isSaved) {
  //     setSavedJobs(savedJobs.filter((JOB) => JOB.id != job.id));
  //   } else {
  //     setSavedJobs((prev) => [...prev, job]);
  //   }

  //   setIsSaved(!isSaved);

  // isSaved
  //   ? localStorage.removeItem(`savedJob_${job_id}`)
  //   : localStorage.setItem(
  //       `savedJob_${job_id}`,
  //       JSON.stringify({
  //         job_id,
  //         job_title,
  //         job_location,
  //         employer_name,
  //         job_employment_types,
  //         job_description,
  //       })
  //     );
  //}

  return (
    <div
      onClick={() => redirect("/Job/" + job.id)}
      className="flex flex-col shadow-md gap-3 p-5 border rounded-lg border-[#E4E5E8] bg-white"
    >
      <div className="flex gap-4 justify-between items-center">
        <h1 className="text-[#18191C] font-medium line-clamp-1">
          {job?.title}
        </h1>
        {isSavedPage ? (
          <RemoveFromSaved id={job?.id} />
        ) : (
          <AddToSave job={job} />
        )}
      </div>

      <div className="flex gap-2">
        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-0.5 rounded">
          {job?.job_type}
        </span>
        <span className="text-[#767F8C] text-sm">Salary: ${job?.salary}</span>
      </div>

      <div className="flex justify-between">
        <div className="flex gap-3">
          <img src="/Google-logo.svg" alt="google-logo" />
          <div className="flex flex-col gap-1">
            <h3 className="text-[#18191C] font-medium">{job?.title}</h3>
            <div className="flex gap-2 items-center">
              <span>
                <Image
                  src={"/GreyMapPin.svg"}
                  height={15}
                  width={15}
                  alt="mapPin"
                />
              </span>
              <span className="text-[#767F8C] text-sm font-medium ">
                {job?.location}
              </span>
              <span className="bg-blue-200 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded">
                {job?.employment_type}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end">
        {/* {userData?.company?.id == job.company_id && !isFeatured ? (
            <ViewJobApplicantsBtn job={job}/>
          ) : (
            !isMyJob && !isFeatured && <Button className="bg-white hover:bg-blue-700 cursor-pointer">
              Apply now
            </Button>
          )} */}   

        {!isAppliedJobsPage ? (
          <Link href={"/job/" + job.id}>
            <Button className="cursor-pointer">View Details</Button>
          </Link>
        ) : (
          <JobApplyDeleteBtn job={job} hasApplied />
        )}
      </div>
    </div>

    // <div
    //   className={`p-5 md:p-10 relative rounded-xl flex flex-col gap-4 shadow-sm hover:shadow-lg justify-between text-black dark:text-white  bg-white/10 transition duration-300 border-1 border-gray-100  hover:border-amber-400 ${
    //     formSearch === true ? "max-w-[375px]" : ""
    //   }`}
    // >
    //   {/*<div className="flex items-center gap-3">
    //    <Avatar
    //       src={job.employer_logo}
    //       fallback={job.employer_name?.[0] || "A"}
    //       className="w-10 h-10 rounded-md border border-gray-300 dark:border-zinc-600"
    //     />
    //     </div> */}
    //   {/*<div className="text-sm text-gray-700 dark:text-gray-300 font-medium">
    //       {employer_name}
    //     </div>
    //     <button className="px-2 py-1 bg-indigo-300 rounded-md italic">
    //       {remoteOrOnsite}
    //     </button>
    //    */}
    //   <h1 className="font-semibold   truncate text-xl lg:text-2xl sm:text-xs">
    //     Title: {truncatedTitle}
    //   </h1>
    //   <button className="right-2 top-3  absolute" onClick={handleSave}>
    //     {isSaved ? "❤️" : "🤍"}
    //   </button>

    //   <p className=" text-gray-700 dark:text-gray-300 ">
    //     <span className="font-bold">Description:</span> {truncatedDescription}
    //   </p>

    //   {
    //     (job.company ?  <p className=" text-sm">
    //       <span className="font-bold">Company: </span> {job?.company?.name}
    //     </p> : <div> </div>)

    //   }

    //   <div className="flex gap-7 flex-wrap  mt-2 text-sm text-gray-700 dark:text-gray-300">
    //     <p className=" italic">
    //       <span className="font-bold">Location:</span>
    //       {job.location}
    //     </p>
    //     <p className="italic">
    //       <span className="font-bold">Job-Type: </span> {job.employment_type}
    //     </p>
    //     {/* {employer_website ? (
    //       <Link
    //         href={employer_website}
    //         target="_blank"
    //         className="italic text-blue-400 hover:underline text-lg "
    //       >
    //         Visit
    //       </Link>
    //     ) : (
    //       <span></span>
    //     )} */}
    //   </div>

    //   <div>
    //     <div className="flex justify-between ">
    //       {/* <ApplyButton id={job.id} /> */}

    //       <Link href={`/Job/${job.id}`}>
    //         <Button className="p-3  font-bold rounded-md flex gap-4 px-3 py-2  bg-blue-500">
    //           View Job Details <ChevronRight />
    //         </Button>
    //       </Link>
    //     </div>
    //   </div>
    // </div>
  );
}
