import prismaClient from "@/app/services/prisma";
import { NextRequest, NextResponse } from "next/server";
type Params = Promise<{
  id: string;
}>;

export async function GET(req: NextRequest, { params } : { params: Params }) {
  const v = await params;
  const Job_id = v.id;

  try {
    const res = await prismaClient.application.findMany({
      where: {
        job_id: Job_id,
      },
      include: {
        user: true,
      },
    });
    return NextResponse.json({
      success: true,
      data: res,
    });
  } catch (e: any) {
    console.log(e.message);
    return NextResponse.json({
      success: false,
      data: {
        message: "Something went wrong while gathering applicants",
      },
    });
  }
}


export async function DELETE(req : NextRequest, {params} : {params : Params}){
  const {id} = await params;
  try{
    
  }
  catch(err){

  }
}