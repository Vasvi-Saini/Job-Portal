export const dynamic = "force-dynamic";
import JobCard from "@/Components/Cards/JobCard";
import { JobWithCompanyWithJobs } from "@/lib/types";
import { BriefcaseBusiness } from "lucide-react";

type searchPageQuery = Promise<{
  q: string;
  et: string;
  jt: string;
  sal: string;
  loc: string; 
  page: string;
}>;

export default async function Search({
  searchParams,
}: {
  searchParams: searchPageQuery;
}) {
  const params = await searchParams;
  const query = params.q || "";
  const jt = params?.jt || "";
  const et = params?.et || "";
  const loc = params?.loc || "";
  const sal = params?.sal || "";
  const page = params?.page || "";
  let filteredJobs: JobWithCompanyWithJobs[] | [] = [];

  try {
    const url = new URL("/api/job", process.env.HOST_NAME as string);
    url.searchParams.set("q", query);
    url.searchParams.set("jt", jt);
    url.searchParams.set("et", et);
    url.searchParams.set("loc", loc);
    url.searchParams.set("sal", sal);
    url.searchParams.set("page", page);
    const response = await fetch(url.toString(), { cache: "no-store" });
    const res = await response.json();
    console.log("sfafas", res);
    filteredJobs = res?.jobs || [];
  } catch (e: any) {
    console.log("error at search", e);
  }

  return (

    <div>
      <h1 className="flex gap-5 pb-5 font-bold text-lg">
        All Jobs <BriefcaseBusiness />
      </h1>
      <div className=" gap-9 grid grid-cols-3 md:grid-cols-2 rounded-2xl w-full">
        {filteredJobs.length ? (
          filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
        ) : (
          <p className="text-gray-500 p-4 text-lg">
            No jobs found matching to: "
            <span className="font-bold">{query}</span>"{" "}
          </p>
        )}
      </div>
    </div>
  );
}
