import { AddBulkData } from "@/actions/addBulkJobs";
import React from "react";

export default function BulkDataAddBtn() {
  async function handledata() {
    const res = await AddBulkData();
    alert(res.message);
  }
  return (
    <div>
      <button onClick={handledata}>Add bulk Data</button>
    </div>
  );
}