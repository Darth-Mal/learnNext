import Hello from "../../components/hello";

export default function Home() {
  console.log("what is this? - server side");

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-linear-to-r from-blue-500 to-purple-600">
        <h1 className="text-4xl font-bold text-orange-400">
          Welcome to Tailwind! Is it really working?
        </h1>
      </div>
      <Hello></Hello>
    </>
  );
}
