"use client";
import { generateWinners } from "@/lib/prizedrawActions";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import Section from "./container/Section";
import { getLocalStorageItem } from "@/app/utils/storageUtils";
import { IoClose } from "react-icons/io5";

const GenerateWinners = ({ onClose, onWinnersGenerated }) => {
  const [state, formAction, pending] = useActionState(generateWinners, null);
  const [clientErrors, setClientErrors] = useState({});
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();

  const errors = { ...clientErrors, ...state?.errors }; // combines client and server errors
  const prevInpValues = state?.values || {}; // populate input fields with previous input in case of erroneous input

  const handleSubmit = (formData) => {
    formData.set("jwt", getLocalStorageItem("appAT"));
    formAction(formData);
  };

  console.log("state:", state);
  useEffect(() => {
    if (state?.success) {
      onWinnersGenerated();
    }
  }, [state]);

  return (
    <Section
      classNameOuter="bg-[rgba(32,32,32,0.6)] w-screen h-screen z-50 absolute top-0 left-0"
      classNameInner="bg-white p-8 rounded-xl text-left"
    >
      <form action={handleSubmit} className="flex flex-col gap-8">
        <div className="modal-header flex items-center justify-between pb-2 border-b-2 border-[#eee]">
          <h2 className="font-bold text-xl">Generate Winners</h2>
          <div
            className="flex items-center p-1 rounded-lg hover:bg-slate-200 hover:cursor-pointer text-xl"
            onClick={onClose}
          >
            <IoClose />
          </div>
        </div>
        <div className="modal-body flex flex-col gap-y-4">
          {errors?.general && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {errors?.general && <p>{errors.general}</p>}
            </div>
          )}
          <div className="form-input-row">
            <div className="form-input w-full">
              <label htmlFor="startDate">Start Date</label>
              <input
                type="date"
                name="startDate"
                id="startDate"
                defaultValue={prevInpValues?.startDate || ""}
              />
              {errors?.startDate && (
                <div className="mt-1">
                  {errors.startDate.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="form-input w-full">
              <label htmlFor="endDate">End Date</label>
              <input
                type="date"
                name="endDate"
                id="endDate"
                defaultValue={prevInpValues?.endDate || ""}
              />
              {errors?.endDate && (
                <div className="mt-1">
                  {errors.endDate.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="form-input-row">
            <div className="form-input w-full">
              <label htmlFor="winners">Number of Winners</label>
              <input
                type="number"
                name="winners"
                id="winners"
                defaultValue={prevInpValues?.winners || ""}
              />
              {errors?.winners && (
                <div winners="mt-1">
                  {errors.startDate.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="form-input w-full">
              <label htmlFor="weekNo">Week No.</label>
              <input
                type="number"
                name="weekNo"
                id="weekNo"
                defaultValue={prevInpValues?.weekNo || ""}
              />
              {errors?.weekNo && (
                <div className="mt-1">
                  {errors.weekNo.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>
            <div className="form-input w-full">
              <label htmlFor="type">Type</label>
              <select name="type" id="type">
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
              {errors?.type && (
                <div className="mt-1">
                  {errors.type.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="form-input w-full">
            <label htmlFor="csvFile">Participants CSV</label>
            <input type="file" name="csvFile" id="csvFile" required />
            {errors?.csvFile && (
              <div className="mt-1">
                {errors.csvFile.map((error, index) => (
                  <p key={index} className="text-sm text-red-600">
                    {error}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="modal-footer">
          <div className="flex items-center justify-end gap-2">
            <button
              className="px-6 py-3 bg-slate-200 rounded-lg hover:cursor-pointer"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-[#E87722] rounded-lg hover:cursor-pointer"
              disabled={pending}
            >
              Generate Winners
            </button>
          </div>
        </div>
      </form>
    </Section>
    // </div>
  );
};

export default GenerateWinners;
