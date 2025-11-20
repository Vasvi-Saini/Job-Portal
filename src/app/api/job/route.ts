//@ts-nocheck
import prismaClient from "@/app/services/prisma";
import { getUserFromCookies } from "@/helper";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const user = await getUserFromCookies()
  const body = await req.json();                  //body accept krne k liy
  const dataToSave = {
    ...body,
    company_id : user?.company?.id
  }
  try {
    const data = await prismaClient.openings.create({
      data: dataToSave,
    });
    return NextResponse.json({
      success: true,
      job: data, // jo job create kri h usko vaps bhi bhijwa skte h isliy aesa likha
    });
  } catch (e: any) {
    console.log("error in Post request")
    return NextResponse.json({
      success: false,
      message: e.message,
    });
  }
  
}


export async function GET(req: NextRequest) {
  const url = req.url;
  const urlObj = new URL(url);
  const query = urlObj.searchParams.get("q") || "";
  const jobType = urlObj.searchParams.get("jt") || "";
  const empType = urlObj.searchParams.get("et") || "";
  const location = urlObj.searchParams.get("loc") || "";
  const salary = urlObj.searchParams.get("sal") || "";

  const where: any = {
    OR: [
      {
        title: {
          contains: query, 
          mode: "insensitive",
        },
      },
      {
        company: {
          name: {
            contains: query,
            mode: "insensitive",
          },
        },
      },
    ],
  };

  if (jobType) where.job_type = jobType;
  if (empType) where.employment_type = empType;
  if (location)
    where.location = {
      contains: location,
      mode: "insensitive",
    };
  if (salary)
    where.salary = {
      gte: parseInt(salary) * 100000,
    };
  try {
    const data = await prismaClient.openings.findMany({
      where,
      include: {
        company: {
          include: {
            Owner: true,
          },
        },
      },
    });
    return NextResponse.json({
      success: true,
      jobs: data,
    });
  } catch (e: any) {
    return NextResponse.json({
      success: false,
      message: e.message,
    });
  }
}


