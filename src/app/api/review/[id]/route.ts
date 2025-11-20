import prismaClient from "@/app/services/prisma";
import { Param } from "@/lib/types";
import { NextRequest, NextResponse } from "next/server";

export async function GET(_: NextRequest, { params }: { params: Param }) {
  const param = await params;
  const companyId = param.id;
  try {
    const reviews = await prismaClient.review.findMany({
      where: {
        company_id: companyId,
      },
      include: {
        user: true,
      },
    });
    return NextResponse.json({
      success: true,
      data: reviews,
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({
      success: false,
      message: "Error in handling Reviews",
    });
  }
}
