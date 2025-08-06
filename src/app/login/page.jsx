"use client";
import { Banner } from "@/components/Banner";
import Section from "@/components/container/Section";
import { login } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import {
  getLocalStorageItem,
  setLocalStorageItem,
} from "../utils/storageUtils";

const page = () => {
  const [state, formAction, pending] = useActionState(login, null);
  const [clientErrors, setClientErrors] = useState({});
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  // check if user is already logged in, and redirect
  useEffect(() => {
    const authToken = getLocalStorageItem("appAT");
    if (authToken) {
      router.replace("/");
      return;
    }
    setIsCheckingAuth(false);
  }, [router]);

  // redirect if coming from successful login
  useEffect(() => {
    if (state?.success && state?.jwt) {
      // store token in localStorage
      setLocalStorageItem("appAT", state.jwt);
      setLocalStorageItem(
        "appUser",
        state.user.firstName + " " + state.user.lastName
      );

      // redirect to dashboard
      router.replace("/");
    }
  }, [state, router]);

  const handleSubmit = (formData) => {
    // TODO: insert validation before running formAction
    formAction(Object.fromEntries(formData.entries()));
  };

  const errors = { ...clientErrors, ...state?.errors }; // combines client and server errors
  const prevInpValues = state?.values || {}; // populate input fields with previous input in case of erroneous input

  if (isCheckingAuth) {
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
    <Section
      isFullHeight
      classNameOuter="bg-slate-600"
      classNameInner="flex flex-col gap-4 p-8 rounded-xl bg-slate-200 shadow-2xl"
    >
      <Banner />
      <h1 className="text-3xl text-center font-bold">Welcome back!</h1>

      <form action={handleSubmit} className="flex flex-col gap-4">
        {errors?.general && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {errors?.general && <p>{errors.general}</p>}
          </div>
        )}
        <div className="form-input">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            className=""
            id="email"
            defaultValue={prevInpValues.email || ""}
          />
          {errors?.email && (
            <div className="mt-1">
              <p className="text-sm text-red-600">{errors.email}</p>
            </div>
          )}
        </div>
        <div className="form-input">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            id="password"
          />
          {errors?.password && (
            <div className="mt-1">
              <p className="text-sm text-red-600">{errors.password}</p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-center">
          <button
            type="submit"
            className="px-6 py-3 bg-[#E87722] rounded-lg hover:cursor-pointer"
            disabled={pending}
          >
            Log in
          </button>
        </div>
      </form>
    </Section>
  );
};

export default page;
