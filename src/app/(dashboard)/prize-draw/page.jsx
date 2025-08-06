import Button from "@/components/Button";
import Section from "@/components/container/Section";

const page = () => {
  const winnerCols = [
    "Token",
    "Survey ID",
    "Week/Month No.",
    "Duration",
    "Type",
  ];
  const winnerData = [
    {
      token: "123",
      sid: "abc123",
      period: "June 2025 Draw",
      duration: "June 1, 2025 - June 30, 2025",
      type: "Monthly",
    },
    {
      token: "123",
      sid: "abc123",
      period: "June 2025 Draw",
      duration: "June 1, 2025 - June 30, 2025",
      type: "Monthly",
    },
  ];

  const handleGenerateWinners = () => {
    const token = getLocalStorageItem("appAT");

    if (!token) {
      console.log("Missing auth token!");
      return;
    }

    startTransition(async () => {
      setError("");
      setSuccess("");

      const result = await generateWinners(token);

      if (result.error) {
        setError(result.error);
      } else if (result.success) {
        setWinnerData(result.winners);
        setSuccess("Winners generated successfully!");
      }
    });
  };

  return (
    <Section classNameInner="flex flex-col gap-y-8 items-stretch justify-center text-center">
      <h1 className="text-2xl font-bold text-center">Prize Draw</h1>
      <div className="overflow-x-auto">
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
                <td className="px-8 py-4">{aWinner.sid}</td>
                <td className="px-8 py-4">{aWinner.period}</td>
                <td className="px-8 py-4">{aWinner.duration}</td>
                <td className="px-8 py-4">{aWinner.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 items-center justify-center">
        <button className="px-6 py-3 bg-blue-100 rounded-lg">
          Generate Winners
        </button>
        <button className="px-6 py-3 bg-red-100 rounded-lg">Reset</button>
      </div>
      <div>
        <Button href="/">View your dashboard</Button>
      </div>
    </Section>
  );
};

export default page;
