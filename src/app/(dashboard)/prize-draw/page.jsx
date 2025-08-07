"use client";
import { getLocalStorageItem } from "@/app/utils/storageUtils";
import Button from "@/components/Button";
import Section from "@/components/container/Section";
import GenerateWinners from "@/components/GenerateWinners";
import { getListOfWinners } from "@/lib/prizedrawActions";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const page = () => {
  const winnerCols = ["Token", "Week/Month No.", "Duration", "Type"];
  const router = useRouter();
  const [isUserAuthorized, setIsUserAuthorized] = useState(false);
  const [isWinnersFetched, setIsWinnersFetched] = useState(false);
  const [winnerData, setWinnerData] = useState([]);
  const [isWinnerModalShown, setIsWinnerModalShown] = useState(false);

  useEffect(() => {
    const authToken = getLocalStorageItem("appAT");
    if (!authToken) {
      router.replace("/login");
    } else {
      const appUser = getLocalStorageItem("appUser");
      setIsUserAuthorized(true);
    }
  }, [router]);

  useEffect(() => {
    const listOfWinnersResp = async () => {
      try {
        const authToken = getLocalStorageItem("appAT");
        if (!authToken) {
          throw new Error("Missing token");
        }
        const listOfWinnersResp = await getListOfWinners(authToken);
        if (listOfWinnersResp.success) {
          setWinnerData(listOfWinnersResp.winners);
          setIsWinnersFetched(true);
        }
      } catch (error) {
        console.log("Error: " + error.message);
      }
    };
    listOfWinnersResp();
  }, []);

  const handleWinnersGenerated = () => {
    console.log("TO DO: update the list of winners here");
    setIsWinnerModalShown(false);
  };

  const formatDate = (dateISO) => {
    return new Date(dateISO).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
    <Section classNameInner="flex flex-col gap-y-8 items-stretch justify-center text-center">
      {isWinnerModalShown && (
        <GenerateWinners
          onClose={() => setIsWinnerModalShown(false)}
          onWinnersGenerated={handleWinnersGenerated}
        />
      )}
      <h1 className="text-2xl font-bold text-center">Prize Draw</h1>
      <div className="overflow-x-auto">
        {isWinnersFetched ? (
          <table className="w-full">
            <thead>
              <tr>
                {winnerCols.map((aCol, idx) => (
                  <th className="px-8 py-4" key={idx}>
                    {aCol}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {winnerData.map((aWinner, idx) => (
                <tr key={idx}>
                  <td className="px-8 py-4">{aWinner.token}</td>
                  <td className="px-8 py-4">{aWinner.week_no}</td>
                  <td className="px-8 py-4">
                    {formatDate(aWinner.start_date) +
                      " - " +
                      formatDate(aWinner.end_date)}
                  </td>
                  <td className="px-8 py-4">{aWinner.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading table of winners...</p>
          </div>
        )}
      </div>
      <div className="flex gap-4 items-center justify-center">
        <button
          className="px-6 py-3 bg-blue-100 rounded-lg"
          onClick={() => setIsWinnerModalShown(true)}
        >
          Generate Winners
        </button>
        <button className="px-6 py-3 bg-red-100 rounded-lg">Reset</button>
      </div>
      <div className="flex gap-4 items-center justify-center">
        <Button href="/">View your dashboard</Button>
        <Button type="logout">Log out</Button>
      </div>
    </Section>
  );
};

export default page;
