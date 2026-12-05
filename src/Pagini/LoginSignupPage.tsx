import { useState, type SubmitEvent } from "react";
import { supabase } from "../lib/LinkToDataBase";
// const - variabile care NU vor fi inlocuite cu altele
//[a1,a2] a1- valoarea ; a2-functia care schimba acea valoarea
function LoginSignup() {
  const [mode, setMod] = useState<"signin" | "signup">("signin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setloading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // butonul de show/hide password
  const [confirmPassword, setConfirmPassword] = useState("");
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
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    const email = `${CleanUsername}@robobee.app`; //echivalent cu CleanUsername+'@robobee.app
    setloading(true);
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
    <div className="min-h-screen bg-amber-100 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-amber-50 w-full max-w-sm rounded-2xl shadow-lg p-8 flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-amber-600 text-center">
          RoboBee 🐝{" "}
        </h1>
        <p className=" text-center text-gray-500">
          {mode === "signin" ? "Sign in to your account" : "Create new account"}
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-x1"
          >
            {showPassword ? "🔒" : "👀"}
          </button>
        </div>

        {mode === "signup" && (
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        )}

        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg py-2 disabled:opacity-50"
        >
          {loading
            ? "Please wait..."
            : mode === "signin"
              ? "Sign in"
              : "Create account"}
        </button>
        <button
          type="button"
          onClick={() => {
            setMod(mode === "signin" ? "signup" : "signin");
            setError("");
            setConfirmPassword("");
          }}
          className="text-sm text-amber-700 hover:underline"
        >
          {mode === "signin"
            ? "If you don't have an account, create one"
            : "Already have an account? Sign in"}
        </button>
      </form>
    </div>
  );
}
//SHA-256 // to add
export default LoginSignup;
//min-h-screen (ca fundalul sa acopere tot ecranul)
//bg-amber-50 (culoarea)
//flex items-center justify center - centrare verticala si orizontala'
//p-4 spatierea
//<input/> este self closing tab
//placeholder - arta un text, dintr-un box gol
// onChange face ca inputul sa fie dinamic, sa se schimbe odata cu ce scrie user-ul
//e. target value schimba starea/actualizeaza
//rounded-lg - colturi rotunjite
// px, py -spatierea interioara pe axele x si y
//focus:ring-2 focus:ring-amber-400 deseneaza un contur extra
//type="submit" - trimite raspunsul undeva mai deparete
//daca sunt {} in cod asta inseamna ca e In javascript, nu text
//disabled={loading} -> daca isi da load atunci butonul nu mai functioneaza
//div className="relative"  - e punctul de referinta. Va fi aceasta cutie punctul de reper, nu pagina
//w-full-ocupa tot div-ul
//pr-padding right
//  onChange={(e) => setPassword(e.target.value)} - este un arrow function, o scriere mai simpla a unei functii(sintaxa) acel (e) are rolul de a salva
// in react && inseamna 'atunci' (la if-uri)
