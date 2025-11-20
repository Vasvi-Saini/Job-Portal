//@ts-nocheck
import prismaClient from "@/app/services/prisma";
import { getUserFromCookies } from "@/helper";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params } : {params : Promise<{id : string}>}) {

  const {id} = await params;

  try {
    const job = await prismaClient.openings.findUnique({
      where: {
        id: id,
      },
      include: {
        company: {
          include : {
            jobs : {
              where :{
                NOT: {
                  id : id
                }
              }
            }
          }
        }, 
      },
    });

    // let userHasApplied = false;

    // const application = await prismaClient.application.findMany({
    //   where: {
    //     job_id: id,              // id aai params s 
    //     user_id: user.id,             // mera user aya getUserFromCookies s age dono match hogye toh mne apply kiya hua h     
    //   },
    // });
    // if (application.length > 0) userHasApplied = true;   // toh mne agr apply kiya h toh application ki kuch length hogi isliy applied true

    // if (job) {
      // const finalData = {
      //   ...job,
        // userHasApplied,         ab jo response m khali data bheja tha usme mne apply kiya h ya nhi vo bhi bheja
      // };
      return NextResponse.json({
        success: true,
        data: job    // here
      });
    // }

  } catch (err : any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}

export async function DELETE(req: NextRequest, { params } : {params : Promise<{id : string}>}) {
  try {
    const Jobid = params.id;
    const res = await prismaClient.Openings.delete({
      where: {
        id: Jobid,
      },
    });
    return NextResponse.json({
      success: true,
      message: "Successfully deleted",
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}

export async function POST(req: NextRequest, { params } : {params : Promise<{id : string}>}) {
  const jobId = params.id;
  const body = await req.json();

  try {
    const res = await prismaClient.Openings.update({
      where: {
        id: jobId,
      },
      data: body, //update krke data ky rkhna h
    });
    return NextResponse.json({
      success: true,
      message: "Data Updated Successfully!..",
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      success: false,
      message: "Can not delete data",
    });
  }
}

// replace krne wali chiz is Put, poora nya obj bhejna is POST, JOb k andr kuch thoda change krna is Patch(updation)
