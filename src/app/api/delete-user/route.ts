import prismaClient from "@/app/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  try {
    await prismaClient.user.delete({
      where: {
        id: body,
      },
    });
    return NextResponse.json({
      success: true,
      message: "User deleted Successfully",
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
  
}
