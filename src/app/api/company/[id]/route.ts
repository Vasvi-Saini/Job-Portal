//@ts-nocheck
import prismaClient from "@/app/services/prisma";
import { Param } from "@/lib/types";
import { NextResponse } from "next/server";

export async function GET(_, { params }: { params: Param }) {
  const { id } = await params;
  try {
    const company = await prismaClient.company.findUnique({
      where: {
        id: id,
      },
      include: {
        Owner: true,
        jobs: true,
      },
    });
    return NextResponse.json({
      success: true,
      data: company,
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const updatedCompanyData = { 
    name: body.name,
    description: body.des,
  };
  try {
    const updcomp = await prismaclient.company.update({
      where: {
        ownerid: body.ownerId,
      },
      data: updatedCompanyData,
    });
    return NextResponse.json({
      success: true,
      data: updcomp,
    });
  } catch (e: any) {
    console.log(e);
    return NextResponse.json({
      success: false,
    });
  }
}

export async function DELETE(
  req,
  { params }: { params: Promise<{ id: string }> }
) {
  const id = params.id;
  try {
    const res = await prismaClient.company.delete({
      where: {
        id: id,
      },
    });
    return NextResponse.json({
      success: true,
      message: "Company deleted successfully!",
    });
  } catch (err) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}
