//@ts-nocheck
// import React from "react";

// export default function CompanyCard({ comp }) {
//   return (
//     <div
//       key={comp.id}
//       className="p-4 flex flex-col items-center gap-4 w-[306px] h-[360px] bg-blue-200 rounded-2xl"
//     >
//       <h1>Company Name : {comp.name}</h1>
//       <p>Description: {comp.description}</p>
//       <hr />
//       <p>Owner Email: {comp.Owner.email}</p>
//     </div>
//   );
// }

import { Button } from "@radix-ui/themes";
import Image from "next/image";
import Link from "next/link";
export default function CompanyCard({ comp }) {
  console.log(comp);
  //phle hum yha parameter m {comp} lere the
  return (
    // <div className="flex flex-col shadow-md  p-5 gap-5 border border-[#E4E5E8] bg-white ">
    //   <div className="flex gap-3">
    //     <Image src="/pink-logo.svg" alt="google-logo" width={47} height={47} />
    //     <div className="flex flex-col gap-3">
    //       <div className="flex gap-2">
    //         <h3 className="text-[#18191C] font-medium">{comp?.name}</h3>
    //         <span className="bg-[#FDEEEE] text-[#E05151] text-xs px-3 py-1 rounded-xl">
    //           Featured
    //         </span>
    //       </div>
    //       {/* <span>{JSON.stringify(comp)}</span> */}
    //       <div className="flex gap-1 items-center">
    //         <span>
    //           <Image
    //             src={"/GreyMapPin.svg"}
    //             height={15}
    //             width={15}
    //             alt="mapPin"
    //           />
    //         </span>
    //         <span className="text-[#767F8C] text-xs  ">{comp?.location}</span>
    //       </div>
    //     </div>
    //   </div>
    //   <Link href={"/group/company/" + comp?.id}>
    //
    //   </Link>
    // </div>

    <div className="max-w-sm rounded-lg bg-white shadow-lg border border-gray-200 overflow-hidden transition-transform transform hover:scale-105">
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0 h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
            <span className="text-3xl font-bold text-white">
              {comp.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-1">
              {comp.name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-1 mb-3">
              {comp.description}  
            </p>
            <p className="text-[#0965CC] bg-[#E7F0FA] w-full py-2 rounded-md text-center text-sm font-medium">
              Open Position({comp?.jobs?.length})
            </p>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 p-4">
        <Link href={"/group/company/" + comp.id}>
          <button className="w-full py-2 px-4 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition duration-200 cursor-pointer">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
