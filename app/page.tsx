import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <div className="z-10 max-w-5xl w-full items-center justify-between">
        <h1 className="text-5xl font-bold text-center mb-4 text-gray-900">
          Welcome to Caviar Club
        </h1>
        <p className="text-center text-lg mb-8 text-gray-700">
          Get started by signing up for an account
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/sign-up"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Sign Up
          </Link>
          <Link
            href="/sign-in"
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}

