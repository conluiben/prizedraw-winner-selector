"use client";
import { Banner } from "@/components/Banner";
import Section from "@/components/container/Section";
import { login } from "@/lib/auth";
import { useActionState, useState } from "react";

const page = () => {
  const [state, formAction, pending] = useActionState(login, null);
  const [clientErrors, setClientErrors] = useState({});

  const handleSubmit = (formData) => {
    // TODO: insert validation before running formAction
    formAction(formData);
  };

  const errors = { ...clientErrors, ...state?.errors }; // combines client and server errors
  const prevInpValues = state?.values || {}; // populate input fields with previous input in case of erroneous input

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
            {errors.general.map((error, index) => (
              <p key={index}>{error}</p>
            ))}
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
              {errors.email.map((error, index) => (
                <p key={index} className="text-sm text-red-600">
                  {error}
                </p>
              ))}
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
              {errors.password.map((error, index) => (
                <p key={index} className="text-sm text-red-600">
                  {error}
                </p>
              ))}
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
