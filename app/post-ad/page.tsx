import { redirect } from "next/navigation";
import React from "react";

const page = () => {
  redirect("/post-ad/select-category");
  return <div></div>;
};

export default page;
