import { useState, type SubmitEvent } from "react";
import { supabase } from "C:/Users/icato/Documents/projects/RoboBeeSite/src/lib/LinkToDataBase.ts";

function LoginSignup() {
  const [mode, setMod] = useState<"signin" | "signup">("signin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setloading] = useState(false);
  // sunt valori care pot sa fie inlocuite, comform nevoii. cu exceptia primei si ultimei optiuni, care au doar 2 posibilitati

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    //async pune functia sa ruleze in paralel pe lat thred, astfel codul nu ramane blocat
    // HandleSubmit - functia care ruleaza
    event.preventDefault(); //opreste reincarcarea paginii, permite cum ar veni trimterea in database
    setError(""); //reseteaza eroarea - daca e cazul
    const CleanUsername = username.trim().toLocaleLowerCase();

    if (
      !/^[a-z0-9_]{3,20}$/.test(CleanUsername)
    ) //verifica daca intradevar Username-ul este in parametrii respectivi, sunt regex-uri.
    {
      setError("Username: 3-20 characters, only letters, numbers and _");
      return;
    }

    if (password.length < 8) {
      setError("Password must have at least 8 characters");
      return;
    }

    const email = `${CleanUsername}@robobee.app`; //echivalent cu CleanUsername+'@robobee.app

    if (mode === "signup") // verifica si tipul de date, nu doar valoarea
    {
      const { error } = await supabase.auth.signUp({
        // asteapta bana baze de date raspunde
        email,
        password, // sunt "trantite asa" deaorece corespunde numele cu cel din baza de date. Js permite aceasta sintaxa
        options: { data: { username: CleanUsername } }, //salveaza nu in baza de date ci intr-un json datele, ca apoi sa fie procesate in baza de date
      });
      if (error) {
        setError(
          error.message.includes("already registered")
            ? "This username is taken"
            : error.message,
          // am folosit ? : pt ca in set error sa se 'returneze' datele corespunzatoare
        );
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError("Wrong username or password");
    }
    setloading(false);
  }
  //div -caseta
  //form - caseta care colecteaza ceea ce ii introduce utilizatorul
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-sm rounded-2x1 shadow-lg p-8 flex flex-col gap-4"
      ></form>
    </div>
  );
}
