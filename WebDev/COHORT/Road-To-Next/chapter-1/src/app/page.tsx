import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h2 className="text-6xl">Home Page.</h2>
      <Link
        className="underline text-4xl"
        href={`/tickets`}
      >
        Go to Tickets Page
      </Link>
    </div>
  );
}
