"use client";
import { Button } from "@radix-ui/themes";
import { useUserContext } from "../Contexts/UserContext";
import { Openings } from "../../../generated/prisma";

export default function EditDeleteJob({ job }: { job: Openings }) {
  const { userData } = useUserContext();

  async function handleDelete() {
    const res = await fetch(
      process.env.NEXT_PUBLIC_HOST_NAME + "/api/job/" + job.id
    );
    const data = await res.json();

    alert(data.message);
  }

  if (userData?.company?.id === job?.company_id) {
    return (
      <div className="flex gap-5">
        <Button onClick={handleDelete}>Delete</Button>
        <Button>Update</Button>
      </div>
    );
  } else return null;
}
