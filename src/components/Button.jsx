"use client";
import { removeLocalStorageItem } from "@/app/utils/storageUtils";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Button = ({ href = "#", children, type = "link" }) => {
  const router = useRouter();
  const handleLogout = () => {
    removeLocalStorageItem("appAT");
    removeLocalStorageItem("appUser");
    router.push("/login");
  };

  if (type === "logout") {
    return (
      <button
        className="px-6 py-4 bg-red-200 hover:bg-red-100 rounded-lg duration-200 hover:cursor-pointer"
        onClick={handleLogout}
      >
        Log out
      </button>
    );
  }
  return (
    <Link
      href={href}
      className="px-6 py-4 bg-slate-200 hover:bg-slate-100 rounded-lg duration-200 hover:cursor-pointer"
    >
      {children}
    </Link>
  );
};

export default Button;
