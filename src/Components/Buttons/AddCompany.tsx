///@ts-nocheck
"use client";
import { Button, Dialog, Flex, Text, TextField } from "@radix-ui/themes";
import { redirect } from "next/navigation";
import React, { useState } from "react";
import { Toaster } from "../ui/sonner";
import { toast } from "sonner";

export default function AddCompany() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function handleCompanyData() {
    const data = {
      name: name,
      description: description,
    };

    const res = await fetch(
      process.env.NEXT_PUBLIC_HOST_NAME + "/api/company",
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    );

    console.log("this->", res);

    const resData = await res.json();
    console.log("this is the company added response data", resData);

    if (resData.success) {
      toast(resData.message);
      redirect("/group/company");
    }

    toast(resData.message);
  }
  return (
    <div>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button>Add Company</Button>
        </Dialog.Trigger>

        <Dialog.Content maxWidth="450px">
          <Dialog.Title>Create Your Company</Dialog.Title>
          <Dialog.Description size="2" mb="4">
            Add details of your company
          </Dialog.Description>

          <Flex direction="column" gap="3">
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Name
              </Text>
              <TextField.Root
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Description
              </Text>
              <TextField.Root
                placeholder="Enter your email"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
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
              <Button onClick={handleCompanyData}>Create Company</Button>
            </Dialog.Close>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
