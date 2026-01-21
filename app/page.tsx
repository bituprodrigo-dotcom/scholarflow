import { UserButton, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-8">ScholarFlow</h1>
      
      <div className="bg-slate-800 p-8 rounded-lg shadow-xl text-center">
        <p className="mb-4 text-gray-300">Sua plataforma de análise acadêmica com IA</p>
        
        {/* Mostra se o usuário NÃO estiver logado */}
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Entrar com Google
            </button>
          </SignInButton>
        </SignedOut>

        {/* Mostra se o usuário ESTIVER logado */}
        <SignedIn>
          <div className="flex flex-col items-center gap-4">
            <p>Bem-vindo de volta!</p>
            <UserButton afterSignOutUrl="/" />
            <Link href="/dashboard" className="text-blue-400 hover:underline">
              Ir para o Dashboard
            </Link>
          </div>
        </SignedIn>
      </div>
    </main>
  );
}