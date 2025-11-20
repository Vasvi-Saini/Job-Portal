"use client";
import { Button, Dialog, Flex, Text, TextField } from "@radix-ui/themes";
import { FilePenLine } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Company } from "../../../generated/prisma";
import { CompanyWithOwnerWithJobs } from "@/lib/types";
import { useUserContext } from "../Contexts/UserContext";


export default function EditCompanyBtn({ company } : {company : CompanyWithOwnerWithJobs}) {
  const {userData} = useUserContext()
  const [name, setname] = useState<string>(company?.name);
  const [des, setdes] = useState<string>(company?.description);
  const [loading, setloading] = useState(false);

  async function handelsubmit() {
    const obj = {
      name,
      des,
    };
    const request = await fetch(
      process.env.HOST_NAME + "/api/company/" + company?.id,
      {
        method: "PUT",
        body: JSON.stringify({
          ownerId: company?.Owner?.id,
          ...obj,
        }),
      }
    );
    const resp = await request.json();
    if (resp.success) {
      toast("Company details edited!");
    }
  }
  if (userData?.id === company?.Owner?.id) {
    return (
      <div>
        <Dialog.Root>
          <Dialog.Trigger>
            <button className="text-gray-500 hover:text-blue-600 transition-colors bg-transparent border-none">
              <FilePenLine size={20} />
            </button>
          </Dialog.Trigger>

          <Dialog.Content maxWidth="450px">
            <Dialog.Title>Edit profile</Dialog.Title>
            <Dialog.Description size="2" mb="4">
              Make changes to your company.
            </Dialog.Description>

            <Flex direction="column" gap="3">
              <label>
                <Text as="div" size="2" mb="1" weight="bold">
                  Name
                </Text>
                <TextField.Root
                  placeholder="Enter name"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
              </label>
              <label>
                <Text as="div" size="2" mb="1" weight="bold">
                  Description
                </Text>
                <TextField.Root
                  placeholder="Enter description"
                  value={des}
                  onChange={(e) => setdes(e.target.value)}
                />
              </label>
            </Flex>

            <Flex gap="3" mt="4" justify="end">
              <Dialog.Close>
                <Button variant="soft" color="gray">
                  Cancel
                </Button>
              </Dialog.Close>
              <Dialog.Close>
                <Button onClick={handelsubmit}>Save</Button>
              </Dialog.Close>
            </Flex>
          </Dialog.Content>
        </Dialog.Root>
      </div>
    );
  }
}
