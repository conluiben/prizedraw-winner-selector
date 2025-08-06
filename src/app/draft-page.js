"use client";
import Button from "@/components/Button";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getLocalStorageItem } from "./utils/storageUtils";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const authToken = getLocalStorageItem("appAT");
    if (authToken) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [router]);
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full h-screen">
      <div>
        <h1 className="text-3xl">Loading</h1>
      </div>
    </div>
  );
}
