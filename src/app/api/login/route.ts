import { createToken } from "@/app/services/jwt";
import prismaClient from "@/app/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  // if user is already existing
  const existingUser = await prismaClient.user.findUnique({
    where: {
      email: body.email,
    },
  });

  if (!existingUser) {
    return NextResponse.json({
      success: false,
      message: "User does not exist",
    });
  }

  //  const isValidPassword

  if (existingUser.password !== body.password) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid credentials",
      },
      { status: 401 }
    );
  }

  const tokenData = {
    id: existingUser.id,
  };

  const token = createToken(tokenData);

  // const res = NextResponse.redirect(process.env.NEXT_PUBLIC_HOST_NAME + "/");
  const res = NextResponse.json({
    success: true,
    data: existingUser,
    message: "Logged In Successfully!",
  });
  res.cookies.set("token", token);

  return res;
}

// export async function POST(req: NextRequest) {
//   try {
//     console.log("=== Login API Called ===");

//     const body = await req.json();
//     console.log("Request body:", body);

//     // if user is already existing
//     console.log("Searching for user with email:", body.email);
//     const existingUser = await prismaClient.user.findUnique({
//       where: {
//         email: body.email,
//       },
//     });
//     console.log("User found:", existingUser ? "Yes" : "No");

//     if (!existingUser) {
//       console.log("User does not exist");
//       return NextResponse.json({
//         success: false,
//         message: "User does not exist",
//       }, { status: 200 });
//     }

//     console.log("Checking password...");
//     if (existingUser.password !== body.password) {
//       console.log("Password mismatch");
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Invalid credentials",
//         },
//         { status: 200 }
//       );
//     }

//     console.log("Password correct, creating token...");
//     const tokenData = {
//       id: existingUser.id,
//     };

//     const token = createToken(tokenData);
//     console.log("Token created successfully");

//     const res = NextResponse.json({
//       success: true,
//       data: existingUser,
//       message: "Logged In Successfully!",
//     });

//     res.cookies.set("token", token);
//     console.log("Cookie set, returning response");

//     return res;
//   } catch (error : any) {
//     console.error("=== Login API Error ===");
//     console.error("Error name:", error.name);
//     console.error("Error message:", error.message);
//     console.error("Error stack:", error.stack);
//     console.error("Full error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Internal server error",
//         error: error.message,
//         errorDetails: String(error),
//       },
//       { status: 500 }
//     );
//   }
// }
