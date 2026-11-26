import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-5 text-5xl font-medium sm:text-7xl">
        This page <span className="serif-i">wandered off.</span>
      </h1>
      <Link href="/" className="mt-10 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-white hover:bg-violet">
        Back home
      </Link>
    </div>
  );
}
