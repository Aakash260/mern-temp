"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const role =
    typeof window !== "undefined"
      ? localStorage.getItem("role")
      : null;

  function handleLogout() {
    localStorage.removeItem("role");
    router.replace("/login");
    router.refresh();
  }

  if (pathname === "/login") return null;

  return (
    <nav className="flex justify-between items-center p-4 border-b">
      <div className="flex gap-5">
        {role === "admin" && (
          <>
            <Link href="/products">Products</Link>
            <Link href="/features">Features</Link>
            <Link href="/feature-matrix">Feature Matrix</Link>
          </>
        )}

        <Link href="/quote-builder">Quote Builder</Link>
      </div>

      {role && (
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Logout
        </button>
      )}
    </nav>
  );
}