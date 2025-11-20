//@ts-nocheck
"use client";
import {
  Badge,
  Button,
  Card,
  Dialog,
  Flex,
  Spinner,
  Text,
  TextField,
} from "@radix-ui/themes";

import React, { useEffect, useState } from "react";
import { Company, Openings } from "../../../generated/prisma";
import { useUserContext } from "../Contexts/UserContext";

export default function ViewJobApplicantsBtn({
  job,
}: {
  job: Openings & { company: Company };
}) {
  const { userData } = useUserContext();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);

  console.log(applicants)

  useEffect(() => {
    async function getApplicants() {
      setLoading(true);
      const res = await fetch("/api/applicants/" + job.id);
      const Data = await res.json();
      if (Data?.success) {
        setApplicants(Data?.data);
      }
      setLoading(false);
    }
    getApplicants();
  }, []);

  if (userData?.company?.id != job?.company_id) {
    return null;
  }

  
  return (
    <div>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button>View Applicants</Button>
        </Dialog.Trigger>

        <Dialog.Content maxWidth="450px">
          <Dialog.Title>Job Applicants</Dialog.Title>
          <Dialog.Description size="2" mb="4">
            Check the people who had applied for this job
          </Dialog.Description>
          {/* {loading && <Spinner size={3} />} */}
          <div className="flex flex-col gap-2 items-center">
            {applicants?.map((application) => {
              return (
                <Card key={application.id}>
                  <Badge>{application.user.email}</Badge>
                </Card>
              );
            })}
          </div>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
