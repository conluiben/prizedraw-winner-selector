import Button from "@/components/Button";

export default function Home() {
  return (
    <div className="flex flex-col gap-4 items-center justify-center w-full h-screen">
      <div>
        <h1 className="text-3xl">Prize Draw Winners</h1>
      </div>
      <div className="flex gap-2">
        <Button href="/login">Log in</Button>
        <Button href="/signup">Sign up</Button>
      </div>
    </div>
  );
}
