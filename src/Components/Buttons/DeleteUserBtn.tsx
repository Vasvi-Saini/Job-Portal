// "use client";
// import React from "react";
// import { useUserContext } from "../Contexts/UserContext";

// export default function DeleteUserBtn() {
//   const { userData } = useUserContext();
//   async function handleDeleteUser() {
//     const res = await fetch(process.env.NEXT_PUBLIC_HOST_NAME + "/api/delete-user", {
//       method: "DELETE",
//       body: JSON.stringify(userData?.id),
//     });
//     console.log(res)
//     const data = await res.json();
//     if(data.success){
//         await fetch('http://localhost:3000/api/logout' , {
//             method : "DELETE"
//         })
//     }
//     alert(data.message);
//   }
//   return (
//     <button
//       onClick={handleDeleteUser}
//       className="w-full text-left px-3 py-2 rounded hover:bg-red-500 hover:text-white transition"
//     >
//       Delete Account
//     </button>
//   );
// }
