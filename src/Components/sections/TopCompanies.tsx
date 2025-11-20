import Image from "next/image";
import Link from "next/link";
import React from "react";
import CompanyCard from "../Cards/CompanyCard";
import { Company } from "../../../generated/prisma";

export default async function TopCompanies() {
  const res = await fetch(process.env.HOST_NAME + '/api/company');
  const data = await res.json();
  const companies : Company[] = data?.data

  return (
    <section className="w-[75%] flex flex-col gap-8 bg-white py-20">
      <div className="flex justify-between ">
        <h1 className="text-4xl font-medium">Top Companies</h1>
        <button className="flex gap-3 px-3 py-2 border-1 border-[#E7F0FA]">
          <Link href={"/group/company"} className="text-[#0A65CC]">
            View All
          </Link>
          <Image
            src={"right-arrow.svg"}
            width={"20"}
            height={"20"}
            alt="arrow"
          />
        </button>
      </div>
      <div className="grid grid-cols-3 h-fit gap-6">
        {companies.map((comp, index) => {
          return <CompanyCard key={index} comp={comp} />;
        })}
      </div>
    </section>
  ); 
}
