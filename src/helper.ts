//@ts-nocheck
import { cookies } from "next/headers";
import { verifyToken } from "./app/services/jwt";
import prismaClient from "./app/services/prisma";

export async function getUserFromCookies() {

  const userCookies = await cookies();
  const token = userCookies.get("token")?.value;
  if (!token)  return null;
 
  const data = verifyToken(token) ; 
  
  if (!data){
     console.log("error in verifying token", data);
     return null;
  } 

  const user = await prismaClient.user.findUnique({
    where: {
      id: data.id
    },

    include: {
      company: true,
    },
    omit: {
      password: true,
    },
  });
 
  if(!user) return null

  return user;
}
