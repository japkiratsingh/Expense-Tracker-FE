"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useIsAuthenticated } from "@/lib/hooks/use-auth";
import { ROUTES } from "@/constants";
import { Loader2 } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const isAuthenticated = useIsAuthenticated();

  console.log({ isAuthenticated });

  useEffect(() => {
    if (isAuthenticated) {
      router.push(ROUTES.DASHBOARD);
    } else {
      router.push(ROUTES.LOGIN);
    }
  }, [isAuthenticated, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );
}
