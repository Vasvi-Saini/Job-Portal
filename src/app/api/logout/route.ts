import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function DELETE() {
  try {
    const cookie = await cookies(); //STUDY IN DEPTH
    cookie.delete("token");
    const res = NextResponse.redirect(process.env.NEXT_PUBLIC_HOST_NAME + "/");
    res.cookies.delete("token");
    return res;
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      message: err.message,
    });
  }
}
