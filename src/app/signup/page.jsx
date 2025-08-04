"use client";
import Section from "@/components/container/Section";
import { signup } from "@/lib/auth";
import { useActionState, useState } from "react";

const page = () => {
  const [state, formAction, pending] = useActionState(signup, null);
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
      <h1 className="text-3xl text-center font-bold">Welcome new user!</h1>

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
        <div className="form-input-row">
          <div className="form-input w-full">
            <label htmlFor="fname">First Name</label>
            <input
              type="text"
              name="fname"
              id="fname"
              placeholder="John"
              defaultValue={prevInpValues?.fname || ""}
            />
            {errors?.fname && (
              <div className="mt-1">
                {errors.fname.map((error, index) => (
                  <p key={index} className="text-sm text-red-600">
                    {error}
                  </p>
                ))}
              </div>
            )}
          </div>
          <div className="form-input w-full">
            <label htmlFor="lname">Last Name</label>
            <input
              type="text"
              name="lname"
              id="lname"
              placeholder="Doe"
              defaultValue={prevInpValues?.lname || ""}
            />
            {errors?.lname && (
              <div className="mt-1">
                {errors.lname.map((error, index) => (
                  <p key={index} className="text-sm text-red-600">
                    {error}
                  </p>
                ))}
              </div>
            )}
          </div>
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

        <div className="form-input">
          <label htmlFor="confirmPassword">Re-type your Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Re-type password"
            id="confirmPassword"
          />
          {errors?.confirmPassword && (
            <div className="mt-1">
              {errors.confirmPassword.map((error, index) => (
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
            Sign Up
          </button>
        </div>
      </form>
    </Section>
  );
};

export default page;
