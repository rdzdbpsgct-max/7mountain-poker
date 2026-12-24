"use client";

import { useEffect } from "react";
import StatusPage from "@/components/StatusPage";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <StatusPage retry={retry} />;
}
