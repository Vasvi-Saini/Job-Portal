//@ts-nocheck
"use client";
import Link from "next/link";
import React, { useState } from "react";

export default function ApplyButton({ id }) {
  const [clicked, setClicked] = useState(false);
  function handleClicked() {
    setClicked(true);
  }
  return (
    <div>
      <Link href="">
        <button
          className="p-3  font-bold rounded-2xl"
          onClick={handleClicked}
        >
          Apply
        </button>
      </Link>
    </div>
  );
}