export const dynamic = "force-dynamic";
import Footer from "@/Components/Layout/Footer";
import FeaturedJobs from "@/Components/sections/FeaturedJobs";
import Hero from "@/Components/sections/Hero";
import TopCompanies from "@/Components/sections/TopCompanies";

export default async function HomePage() {
  let searchedJobs = [];
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/job");
    const data = await res.json();
    searchedJobs = data?.jobs;
  } catch (e: any) {
    console.log(e.message);
  }

  return (
    <main className="min-h-[85vh] flex flex-col items-center w-full h-fit ">
      <Hero />
      <FeaturedJobs />
      <TopCompanies />
      <Footer />

      {/* <div className="flex flex-col gap-4 rounded-2xl w-full">
        {searchedJobs?.map(
          (job) => (
            <JobCard key={job.id} job={job} />
          ) // formSearch nhi bheja toh by default it is false
        )} */}

      {/* {
         searchedJobs.map((job)=>{
            return(
               <JobCard key={job.job_id} job={job}/>
            )
         })
      } */}
      {/* </div> */}
    </main>
  );
}
