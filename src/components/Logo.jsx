import React from "react";
import config from "../config/config";

export default function Logo({ width = "100px" }) {
  const APP_NAME = config.APP_NAME || "Blog";
  return <div>{APP_NAME}</div>;
}
