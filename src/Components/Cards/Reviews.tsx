//@ts-nocheck
"use client";
import { Button, TextArea } from "@radix-ui/themes";
import { SendIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function Reviews({ company }) {
  const [review, setReview] = useState("");
  const [reviewList, setReviewList] = useState([]);

  useEffect(() => {
    async function getReviews() {
      const res = await fetch(
        process.env.NEXT_PUBLIC_HOST_NAME + "/api/review/" + company?.id
      );
      const data = await res.json();
      setReviewList(data?.data);
    }
    getReviews();
  }, []);

  async function handleCreateReview() {
    const reviewToSave = {
      content: review,
      company_id: company.id,
    };

    const res = await fetch("/api/review/", {
      method: "POST",
      body: JSON.stringify(reviewToSave),
    });

    const data = await res.json();

    if (data.success) {
      toast("Review Created! :)");
      console.log("review created");
    }
  }

  return (
    <div className="flex flex-col gap-2 items-start">
      <TextArea
        size={"3"}
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Write a Review…"
        className="w-full"
      />
      <Button onClick={handleCreateReview}>
        send <SendIcon className="h-4 w-4" />
      </Button>

      <h1>Top Reviews</h1>

      {/* <div className="flex flex-col gap-2 items-start">  </div> */}

      <div className="space-y-3 max-h-60 overflow-y-auto px-1 custom-scrollbar">
        {reviewList.length ? (
          reviewList.map((val) => (
            <div
              key={val.id}
              className="border border-gray-200 p-4 rounded-lg shadow-md bg-white flex gap-3 items-start"
            >
              <div className="w-8 h-8 bg-blue-100 text-blue-800 rounded-full flex items-center justify-center font-semibold text-sm">
                {val?.user?.name?.[0] || "U"}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">
                    {val?.user?.name}
                  </h3>
                </div>
                <p className="mt-1 text-gray-700 italic">“{val.content}”</p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 text-center">No reviews yet.</p>
        )}
      </div>
    </div>
  );
}
