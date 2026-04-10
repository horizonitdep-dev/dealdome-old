import { redirect } from "next/navigation";
import React from "react";

const page = () => {
  // Edit-ad requires both categories and ad ID, redirect to my-ads if accessed directly
  redirect("/settings/my-ads");
  return <div></div>;
};

export default page;
