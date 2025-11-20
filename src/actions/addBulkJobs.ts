//@ts-nocheck
"use server";
import prismaClient from "@/app/services/prisma";
import { newArr } from "@/constants";

export async function AddBulkData() {
  try {
    await prismaClient.Job.createMany({
      data: newArr,
    });
    return {
      success: true,
      message: "Bulk data added successfully",
    };
  } catch (e) {
    return {
      success: false,
      message: e.message,
    };
  }
}
