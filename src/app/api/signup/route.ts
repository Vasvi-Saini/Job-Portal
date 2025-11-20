//@ts-nocheck
import { createToken } from "@/app/services/jwt";
import prismaClient from "@/app/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json(); //json() k baare me pdhna h

  const userTocreate = {
    email: body.email,
    password: body.password,
  };

  try {
    const existingUser = await prismaClient.user.findUnique({
      where: {
        email :  body.email,
      },
    });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User already exists",
        },
        { status: 500 }
      );
    }
    const user = await prismaClient.user.create({
      // it return a new user ie created in the db
      data: userTocreate, // here data is a keyword
    });

    const userTokenData = {
      id: user.id,
    };

    const token = createToken(userTokenData);

    const res = NextResponse.json(
      {
        success: true,
        message: "User created successfully",
        data: user,
      },
      { status: 201 }
    );

    res.cookies.set("token", token);

    return res;
  } catch (e) {
    return NextResponse.json(
      {
        success: false,
        message: e.message,
      },
      { status: 500 }
    );
  }
}
