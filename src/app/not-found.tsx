import React from "react";
import { ComingSoon } from "@/components/ui/ComingSoon";

export default function NotFound() {
  return (
    <ComingSoon
      pageKey="default"
      customConfig={{
        category: "404 / Archive Page Uncharted",
      }}
    />
  );
}
