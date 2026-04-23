import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1 className='text-2xl font-bold text-center mb-4'>This is the home page</h1>
      <Link href="/gallery" className='text-blue-500 hover:text-blue-700 underline text-center block'>Go to gallery</Link>
    </div>
  );
}
