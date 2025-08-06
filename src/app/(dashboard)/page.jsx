"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getLocalStorageItem,
  removeLocalStorageItem,
} from "../utils/storageUtils";
import Button from "@/components/Button";
import Section from "@/components/container/Section";

export default function Dashboard() {
  const router = useRouter();
  const [appUser, setAppUser] = useState(null);
  const [isUserAuthorized, setIsUserAuthorized] = useState(false);

  useEffect(() => {
    const authToken = getLocalStorageItem("appAT");
    if (!authToken) {
      router.replace("/login");
    } else {
      const appUser = getLocalStorageItem("appUser");
      setAppUser(appUser);
      setIsUserAuthorized(true);
    }
  }, [router]);

  const handleLogout = () => {
    removeLocalStorageItem("appAT");
    removeLocalStorageItem("appUser");
    router.push("/login");
  };

  if (!isUserAuthorized) {
    return (
      <Section
        isFullHeight
        classNameOuter="bg-slate-50"
        classNameInner="flex items-center justify-center p-8"
      >
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </Section>
    );
  }
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full h-screen">
      <div>
        <h1 className="text-3xl">
          Welcome to your dashboard{appUser ? `, ${appUser}` : "!"}
        </h1>
      </div>
      <div className="flex gap-4 items-center justify-center">
        <Button href="/prize-draw">Open Prize Draw</Button>
        <Button type="logout">Log out</Button>
      </div>
    </div>
  );
}
