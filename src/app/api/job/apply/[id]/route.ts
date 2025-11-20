import prismaClient from "@/app/services/prisma";
import { getUserFromCookies } from "@/helper";
import { NextRequest, NextResponse } from "next/server";
type Params = Promise<{
  id: string;
}>;
export async function GET(req: NextRequest, { params }: { params: Params }) {
  const user = await getUserFromCookies(); //user_id required in schema
  const v = await params;
  const job_id = v.id; //job_id  required in schema

  if (!user) {
    return NextResponse.json({
      success: false,
      message: "User is not authenticated",
    });
  }

  
  const appToSave = {
    user_id: user?.id,
    job_id: job_id,
  };

  try {
    const application = await prismaClient.application.create({
      data: appToSave,
    });
    return NextResponse.json({
      success: true,
      data: application,
    });
  } catch (e: any) {
    console.log(e.message);
    return NextResponse.json({
      success: false,
      message: "Failed to Apply :(",
    });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Params }) {
  const { id } = await params;
  const user = await getUserFromCookies();

  try {
    await prismaClient.application.deleteMany({
      where: {
        user_id: user?.id,
        job_id: id,
      },
    });
    return sendResponse(true, { message: "Deleted successfully" });
  } catch (e) {
    return sendResponse(false, { message: "Failed to delete" });
  }
}

function sendResponse(success: boolean, data: any) {
  return NextResponse.json({
    success,
    data,
  });
}
