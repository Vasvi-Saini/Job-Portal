//@ts-nocheck
"use client";
import { Button } from "@radix-ui/themes";
import { SendIcon } from "lucide-react";
import React from "react";
import { toast } from "sonner";

export default function JobApplyButton({ job, setUserHasApplied }) {
  async function handleSubmit(e: Event) {
    e.stopPropagation();
    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_HOST_NAME + "/api/job/apply/" + job?.id
      );
      const data = await res.json();
      if (data.success) {
        toast("Applied Succcessfully!!");
        setUserHasApplied(true);
      } else {
        toast(data?.message);
      }
    } catch (e: any) {
      alert(e.messgae);
    }
  }
  return (
    <Button onClick={handleSubmit}>
      <SendIcon size={16} />
      Apply
    </Button>
  );
}
