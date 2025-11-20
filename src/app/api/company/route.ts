import prismaClient from "@/app/services/prisma";
import { getUserFromCookies } from "@/helper";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

  const body = await req.json();
  const user = await getUserFromCookies();

  if(!user){
    return NextResponse.json({
      success : false,
      message :"Unauthorised"
    })
  }
  
  const dataToSave = {
     ...body,
     OwnerId : user.id
  }

  try {
    const Data = await prismaClient.company.create({
      data: dataToSave
    });
    return NextResponse.json({
      success: true,
      message: "Company Added Successfully",
    });
  } catch(e : any) {
    return NextResponse.json({
      success: false,
      message: e.message,
    });
  }
}

export async function GET(req: NextRequest){
  try{
    const companyData = await prismaClient.company.findMany({
      include : {
        jobs: true
      }
    });
    return NextResponse.json({
      success: true,
      message: "Companies found successfully",
      data : companyData
    })
  }
  catch(e: any){
    return NextResponse.json({
      success: false,
      message: e.message,
    });
  }
}