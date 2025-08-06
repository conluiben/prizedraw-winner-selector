"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export function Banner() {
  const searchParams = useSearchParams();
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const urlMessage = searchParams.get("status");
    if (decodeURIComponent(urlMessage) === "newSignUp") {
      setMessage(
        "You have signed up successfully. Log in to view your new dashboard!"
      );
      setShow(true);

      // clear all URL parameters after showing the message
      const url = new URL(window.location);
      url.search = "";
      window.history.replaceState({}, "", url.toString());

      // Auto-hide after 5 seconds
      // const timer = setTimeout(() => {
      //   setShow(false);
      // }, 10000);

      // return () => clearTimeout(timer);
    }
  }, [searchParams]);

  if (!show || !message) return null;

  return (
    <div className="relative w-full bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
      <p>{message}</p>
      <button
        onClick={() => setShow(false)}
        className="absolute top-2 right-2 text-green-500 hover:text-green-700"
      >
        x
      </button>
    </div>
  );
}
