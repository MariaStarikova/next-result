import { useSession, signIn } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="flex items-center justify-between py-3 mx-auto w-full max-w-4xl">
      <div className="flex items-center gap-2">
        <Image src="/logo.png" alt="Result School Logo" width={40} height={40} />
        <h1 className="text-lg font-semibold">Result School</h1>
      </div>
      {session ? (
        <div className="flex items-center gap-2">
          <p className="text-sm text-gray-700">{session.user?.name}</p>
          <span className="text-gray-400">←</span>
          <Link
            href="/events/create"
            className="h-8 px-3 flex items-center text-sm font-medium rounded-md bg-green-600 text-white hover:bg-green-700"
          >
            Создать событие
          </Link>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={() => signIn()}
            className="text-sm font-medium text-gray-400 hover:underline"
          >
            Войти
          </button>
          <span className="text-gray-400">→</span>
        </div>
      )}
    </header>
  );
}
