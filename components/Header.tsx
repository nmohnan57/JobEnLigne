import Link from "next/link";
import React from "react";

export default function Header({ signedIn }: { signedIn?: boolean }) {
  return (
    <header className="flex items-center justify-between py-4 px-2">
      <Link href="/">
        <a className="text-lg font-semibold">Global Freelance Hub</a>
      </Link>

      <div className="flex items-center gap-2">
        {!signedIn ? (
          <Link href="/auth">
            <a className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-md shadow-sm">S'inscrire / Se connecter</a>
          </Link>
        ) : (
          <Link href="/profile">
            <a className="text-sm bg-gray-100 px-3 py-1 rounded-md">Mon compte</a>
          </Link>
        )}
      </div>
    </header>
  );
}