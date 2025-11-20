import CompanyCard from "@/Components/Cards/CompanyCard";
import { Company } from "../../../../../generated/prisma";

export default async function Page() {
  const response = await fetch(process.env.HOST_NAME + "/api/company");
  const resKaData = await response.json();
  const companies = resKaData.data as Company[];

  return (
    <div className="flex flex-col gap-6 items-center w-full ">
      <div className="text-center text-4xl font-bold text-gray-800 mb-8 pt-5">
        COMPANIES LISTED
      </div>
      <div className="grid grid-cols-4 w-full p-4 gap-4">
        {companies.length ? (
          companies.map((comp) => {
            return <CompanyCard comp={comp} key={comp.id} />;
          })
        ) : (
          <h1 className="text-center text-gray-500 text-lg">
            We're currently not listing any companies. Please check back soon!
          </h1>
        )}
      </div>
    </div>
  );
}
