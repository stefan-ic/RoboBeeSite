import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./lib/LinkToDataBase";
import LoginSignupPage from "./Pagini/LoginSignupPage";

function App() {
  const [session, setSession] = useState<Session | null>(null); // tine minte daca utilizatorul e logat sau nu

  useEffect(() => {
    // funtie responsabila de lucrurile care se intampla pe pagina dupa ce isi ia load. cereri catre server
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (
        _event,
        newSession, //transmite in baza de date + tine baza de date up to date
      ) => {
        setSession(newSession);
      },
    );
    return () => data.subscription.unsubscribe();
  }, []);

  if (!session) {
    return <LoginSignupPage />;
  }
  const username = session.user.user_metadata.username;

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center gab-4">
      <h1 className="text-4xl font-bold text-amber-600">
        Welcome, {username}! 🐝
      </h1>
      <button
        onClick={() => supabase.auth.signOut()}
        className="bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg px-6 py-2"
      >
        Sign out
      </button>
    </div>
  );
}
export default App;
