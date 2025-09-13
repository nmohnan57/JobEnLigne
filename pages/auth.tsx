import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useRouter } from "next/router";
import Header from "../components/Header";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const router = useRouter();

  const handleSignUp = async () => {
    setLoading(true);
    setMessage(null);
    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) setMessage(error.message);
    else {
      setMessage("Vérifie ton e-mail pour confirmer l'inscription.");
    }
  };

  const handleSignIn = async () => {
    setLoading(true);
    setMessage(null);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setMessage(error.message);
    else {
      router.push("/");
    }
  };

  return (
    <main className="min-h-screen px-4 pb-8 pt-4 max-w-md mx-auto">
      <Header />
      <section className="mt-6 bg-white p-4 rounded-md shadow">
        <h2 className="text-lg font-medium mb-2">{mode === "signup" ? "Créer un compte" : "Se connecter"}</h2>

        <label className="block text-xs text-gray-600">E-mail</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-2 py-2 mt-1 mb-3" />

        <label className="block text-xs text-gray-600">Mot de passe</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full border rounded px-2 py-2 mt-1 mb-3" />

        {message && <div className="text-sm text-red-600 mb-2">{message}</div>}

        <div className="flex gap-2">
          {mode === "signup" ? (
            <button onClick={handleSignUp} disabled={loading} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded">
              {loading ? "En cours..." : "S'inscrire"}
            </button>
          ) : (
            <button onClick={handleSignIn} disabled={loading} className="flex-1 bg-indigo-600 text-white px-3 py-2 rounded">
              {loading ? "En cours..." : "Se connecter"}
            </button>
          )}

          <button onClick={() => setMode(mode === "signup" ? "signin" : "signup")} className="px-3 py-2 rounded border">
            {mode === "signup" ? "J'ai déjà un compte" : "Créer un compte"}
          </button>
        </div>
      </section>
    </main>
  );
}