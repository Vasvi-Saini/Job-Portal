// import DeleteCompanyButton from "@/Components/Buttons/DeleteCompanytBtn";
// import JobListReviews from "@/Components/Contexts/JobListReviews";
// import { CompanyWithOwnerWithJobs } from "@/lib/types";

import DeleteCompanyButton from "@/Components/Buttons/DeleteCompanytBtn";
import EditCompanyBtn from "@/Components/Buttons/EditCompanyBtn";
import JobListReviews from "@/Components/Contexts/JobListReviews";
import { getUserFromCookies } from "@/helper";
import Link from "next/link";

// type Param = Promise<{   // promise contains an obj that has id
//   id : string
// }>

// export default async function Companypage({
//   params,
// }: {
//   params: Param;
// }) {
//   const {id} = await params;
//   const res = await fetch(process.env.HOST_NAME + "/api/company/" + id); // no need to write GET method as fetch request is implicitely GET but need to write POST explicitely to make request handled by post method on the api/company/id
//   const resKaData = await res.json();
//   const company = resKaData.data as CompanyWithOwnerWithJobs;

//   return (

// <div className="flex flex-col gap-4 items-center p-4">
//   <div className="text-6xl font-bold ">COMPANY DETAILS PAGE</div>
//   <h1 className="text-4xl font-bold">{company.name}</h1>
//   <p>{company.description}</p>
//   <span>{company.Owner.email}</span>
//   <DeleteCompanyButton id={id} />
//   <div className=" w-full flex flex-col gap-4 justify-center p-4">
//     <h1 className="text-5xl font-bold bg-blue-100 p-4 text-center">Jobs Openings</h1>
//     <JobListReviews company={company}/>
//   </div>

// </div>

//  <div>
//    <div className="text-center text-4xl font-bold text-gray-800 mb-8 pt-5 ">COMPANY DETAILS PAGE</div>
//     <div className="max-w-5xl mx-auto my-10 px-6 py-10 bg-white shadow-lg rounded-2xl">

//       <div className="text-center space-y-2">
//         <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
//           {company?.name}
//         </h1>
//         <p className="text-gray-500 text-lg">{company?.description}</p>
//         <p className="text-gray-600">{company?.Owner?.email}</p>

//         <DeleteCompanyButton id={id} />
//       </div>

//       {/* Divider */}
//       <hr className="my-8 border-gray-300" />

//       {/* Job Openings */}
//       <div className="space-y-6">
//         <h2 className="text-3xl font-bold text-center text-blue-600">
//           Job Openings
//         </h2>
//         <JobListReviews company={company} />
//       </div>

//     </div>
//     </div>

type typeparam = Promise<{
  id: string;
}>;

async function page({ params }: { params: typeparam }) {
  const waitparam = await params;
  const id = waitparam.id;
  const currentuser = await getUserFromCookies();
  const request = await fetch(
    process.env.NEXT_PUBLIC_HOST_NAME + "/api/company/" + id
  );
  const resp = await request.json();
  const company = resp?.data;

  const review = await fetch(
    process.env.NEXT_PUBLIC_HOST_NAME + "/api/review/" + id
  );
  const companyreview = await review.json();
  console.log(companyreview);
  const allreview = companyreview.allreview;
  console.log(allreview);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-xl p-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-col items-center md:w-1/3">
            {company.name[0]}
            <h1 className="text-2xl font-bold mt-4 text-gray-800">
              {company.name}
            </h1>
            <p className="text-sm text-gray-600">
              Owned by:{" "}
              <span className="font-medium">{company?.owner?.name}</span>
            </p>
            <p className="text-gray-500 text-lg line-clamp-6">
              {company?.company?.description}
            </p>
            <div className="flex gap-3 mt-4">
              <EditCompanyBtn company={company} />
              <DeleteCompanyButton id={id} />
            </div>
          </div>

          <div className="md:w-2/3">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              About Company
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {company?.description}
            </p>
          </div>
        </div>

        <div className="mt-10">
          <JobListReviews company={company}></JobListReviews>
        </div>
      </div>
    </div>
  );
}

export default page;

// import DeleteCompanyButton from "@/Components/Buttons/DeleteCompanytBtn";
// import JobListReviews from "@/Components/Contexts/JobListReviews";
// import { CompanyWithOwnerWithJobs } from "@/lib/types";
// import Link from "next/link";
// import { Building2, Mail, MapPin, Users, Briefcase } from "lucide-react";

// type Param = Promise<{
//   id: string;
// }>;

// export default async function Companypage({ params }: { params: Param }) {
//   const { id } = await params;

//   // Fetch company data
//   const res = await fetch(process.env.HOST_NAME + "/api/company/" + id);
//   const resKaData = await res.json();
//   const company = resKaData.data as CompanyWithOwnerWithJobs;

//   // Optional: Fetch reviews
//   // const reviewRes = await fetch(process.env.HOST_NAME + "/api/review/" + id);
//   // const reviewData = await reviewRes.json();
//   // const allReviews = reviewData.allreview;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-6xl mx-auto">
//         {/* Header Card */}
//         <div className="bg-white shadow-xl rounded-2xl overflow-hidden mb-8">
//           {/* Banner/Header Section */}
//           <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-32 sm:h-40"></div>

//           <div className="px-6 pb-8">
//             {/* Company Logo & Info */}
//             <div className="flex flex-col md:flex-row gap-6 -mt-16 sm:-mt-20">
//               {/* Logo Section */}
//               <div className="flex flex-col items-center md:items-start">
//                 <div className="bg-white rounded-full p-2 shadow-lg">
//                   <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center border-4 border-white shadow-inner">
//                     <span className="text-4xl sm:text-5xl font-bold text-white">
//                       {company?.name?.[0]?.toUpperCase() || 'C'}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Company Name & Quick Info */}
//               <div className="flex-1 mt-4 md:mt-8 text-center md:text-left">
//                 <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-2">
//                   {company?.name}
//                 </h1>

//                 <div className="flex flex-wrap gap-4 justify-center md:justify-start text-sm text-gray-600 mb-4">
//                   {company?.Owner?.email && (
//                     <div className="flex items-center gap-1">
//                       <Mail className="h-4 w-4" />
//                       <span>{company.Owner.email}</span>
//                     </div>
//                   )}
//                   {company?.Owner?.name && (
//                     <div className="flex items-center gap-1">
//                       <Users className="h-4 w-4" />
//                       <span>Owner: {company.Owner.name}</span>
//                     </div>
//                   )}
//                   {company?.location && (
//                     <div className="flex items-center gap-1">
//                       <MapPin className="h-4 w-4" />
//                       <span>{company.location}</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Action Buttons */}
//                 <div className="flex flex-wrap gap-3 justify-center md:justify-start">
//                   <DeleteCompanyButton id={id} />

//                   {/* Add Edit Button if user is owner */}
//                   {/* {currentUser?.id === company?.Owner?.id && (
//                     <Link
//                       href={`/company/edit/${id}`}
//                       className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition border border-gray-300"
//                     >
//                       Edit Company
//                     </Link>
//                   )} */}

//                   {/* Add Post Job Button if user is owner */}
//                   {/* {currentUser?.id === company?.Owner?.id && (
//                     <Link
//                       href="/addjob"
//                       className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//                     >
//                       + Post Job
//                     </Link>
//                   )} */}
//                 </div>
//               </div>
//             </div>

//             {/* Divider */}
//             <hr className="my-6 border-gray-200" />

//             {/* About Company Section */}
//             <div className="space-y-4">
//               <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
//                 <Building2 className="h-6 w-6 text-blue-600" />
//                 About Company
//               </h2>
//               <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
//                 {company?.description || "No description available."}
//               </p>
//             </div>

//             {/* Company Stats (Optional) */}
//             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
//               <div className="bg-blue-50 rounded-lg p-4 text-center">
//                 <Briefcase className="h-6 w-6 text-blue-600 mx-auto mb-2" />
//                 <p className="text-2xl font-bold text-gray-900">
//                   {company?.jobs?.length || 0}
//                 </p>
//                 <p className="text-sm text-gray-600">Active Jobs</p>
//               </div>

//               {/* Add more stats as needed */}
//               {/* <div className="bg-green-50 rounded-lg p-4 text-center">
//                 <Users className="h-6 w-6 text-green-600 mx-auto mb-2" />
//                 <p className="text-2xl font-bold text-gray-900">500+</p>
//                 <p className="text-sm text-gray-600">Employees</p>
//               </div> */}
//             </div>
//           </div>
//         </div>

//         {/* Job Openings Section */}
//         <div className="bg-white shadow-xl rounded-2xl overflow-hidden p-6 sm:p-8">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
//               <Briefcase className="h-7 w-7 text-blue-600" />
//               Job Openings
//             </h2>
//             {company?.jobs?.length > 0 && (
//               <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
//                 {company.jobs.length} {company.jobs.length === 1 ? 'Position' : 'Positions'}
//               </span>
//             )}
//           </div>

//           <JobListReviews company={company} />
//         </div>

//         {/* Reviews Section (Optional - uncomment if you have reviews) */}
//         {/* <div className="bg-white shadow-xl rounded-2xl overflow-hidden p-6 sm:p-8 mt-8">
//           <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
//             Company Reviews
//           </h2>
//           <ReviewsList reviews={allReviews} />
//         </div> */}
//       </div>
//     </div>
//   );
// }
