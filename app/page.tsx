import { auth, signIn, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen flex items-center justify-center">
      {session ? (
        <form action={async () => { "use server"; await signOut(); }}>
          <p>Connecté en tant que {session.user?.name}</p>
          <button type="submit">Se déconnecter</button>
        </form>
      ) : (
        <form action={async () => { "use server"; await signIn("github"); }}>
          <button type="submit">Se connecter avec GitHub</button>
        </form>
      )}
    </main>
  );
}