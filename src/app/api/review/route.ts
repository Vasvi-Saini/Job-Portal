//@ts-nocheck
import prismaClient from "@/app/services/prisma";
import { getUserFromCookies } from "@/helper";
import { NextRequest, NextResponse } from "next/server";
import React from "react";

export async function POST(req: NextRequest) {
  const user = await getUserFromCookies();
  const body = await req.json();

  const dataToSave = {
    ...body,
    user_id: user.id,
  };

  try {
    const review = await prismaClient.review.create({
      data: dataToSave,
    });
    return NextResponse.json({
      success: true,
      message: " REVIEW ADDED",
    });
  } catch (err) {
    console.log("Error in adding review is", err);
    return NextResponse.json({
      success: false,
      message: "Can not add any review",
    });
  }
}
