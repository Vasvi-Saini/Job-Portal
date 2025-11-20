//@ts-nocheck
'use client'
import { Bookmark } from "lucide-react";
import React from "react";
import { useSavedJobContext } from "../Contexts/SavedJobContext";

export default function AddToSave({job}) {
 const {savedJobs , addToSave} = useSavedJobContext();
  return (
    <button
      onClick={() => addToSave(job)}
      className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
    >
      <Bookmark className="w-3 h-3 text-gray-600" />
    </button>
  );
}
