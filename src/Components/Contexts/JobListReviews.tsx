//@ts-nocheck

import { Box, Tabs, Text } from "@radix-ui/themes";
import React, { useState } from "react";
import JobCard from "../Cards/JobCard";
import Reviews from "../Cards/Reviews";

export default function JobListReviews({ company }) {
 
  return (
    <div className="">
      <Tabs.Root defaultValue="Jobs">
        <Tabs.List>
          <Tabs.Trigger value="Jobs">Jobs</Tabs.Trigger>
          <Tabs.Trigger value="Reviews">Reviews</Tabs.Trigger>
        </Tabs.List>

        <Box pt="3">
          <Tabs.Content value="Jobs">
            <div className="flex flex-col gap-4">
              {company?.jobs?.map((job) => (
                <JobCard key={job.id} job={job} id={company.id}/>
              ))}
            </div>
          </Tabs.Content>

          <Tabs.Content value="Reviews" className="flex flex-col gap-3">
            <Text size="2">All reviews by users</Text>
            <Reviews company={company}/>
          </Tabs.Content>

          {/* <div>{review.map((review) => {})}</div> */}
        </Box>
      </Tabs.Root>
    </div>
  );
}
