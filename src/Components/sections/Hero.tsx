import Image from "next/image";
import React from "react";
import HomeSearchBar from "../ui/HomeSearchBar";

export default function Hero() {
  return (
    <div className="w-full bg-[#F1F2F4] flex justify-center ">
      <section className="flex flex-col gap-25 w-[75%]  py-25 items-center">
        <div className="flex gap-10 justify-between">
          <section className="w-[53%] h-full flex flex-col gap-8">
            <div className="flex flex-col gap-6 w-[75%]">
              <h1 className="text-5xl font-medium">
                Find a job that suits your interest & skills.
              </h1>
              <p className="text-gray-500">
                Browse thousands of job openings from leading companies. Search
                by role, location, or company to discover opportunities that
                match your skills and career goals.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <HomeSearchBar />
              <p className="text-sm text-gray-500">
                Suggestion: Designer, Programming,{" "}
                <span className="text-blue-500">Digital Marketing</span>, Video,
                Animation.
              </p>
            </div>
          </section>
          <section className=" w-[35%] ">
            <Image
              src={"/illustration.svg"}
              height={400}
              width={500}
              alt="hero-image"
              className="object-contain w-full"
            />
          </section>
        </div>

        <div className="w-[85%] grid grid-cols-3 gap-5 items-center ">
          <div className=" flex bg-white p-5  gap-4 rounded-md">
            <Image src={"/Job.svg"} height={50} width={50} alt="icon" />
            <div className="flex flex-col">
              <span>2233243</span>
              <span>Jobs</span>
            </div>
          </div>
          <div className=" flex bg-white p-5  gap-4 rounded-md">
            <Image src={"/Companies.svg"} height={50} width={50} alt="icon" />
            <div className="flex flex-col">
              <span>334323</span>
              <span>Companies</span>
            </div>
          </div>
          <div className=" flex bg-white p-5 gap-4 rounded-md">
            <Image src={"/Candidates.svg"} height={50} width={50} alt="icon" />
            <div className="flex flex-col">
              <span>23434</span>
              <span>Candidates</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
