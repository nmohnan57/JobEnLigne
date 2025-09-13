import React, { useEffect, useState } from "react";
import Header from "../../components/Header";

type Platform = {
  id: string;
  name: string;
  url: string;
  type?: string;
  approved?: boolean;
  logo_url?: string;
  created_at?: string;
};

export default function AdminPage() {
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPlatforms = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/platforms");
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setPlatforms(data);
    } catch (err: any) {
      setError(err.message || "Erreur lors de la récupération");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlatforms();
  }, []);

  const toggleApprove = async (p: Platform) => {
    try {
      await fetch("/api/admin/platforms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: p.id, approved: !p.approved })
      });
      fetchPlatforms();
    } catch (err) {
      // noop
    }
  };

  const remove = async (p: Platform) => {
    if (!confirm(`Supprimer ${p.name} ?`)) return;
    await fetch("/api/admin/platforms", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: p.id })
    });
    fetchPlatforms();
  };

  return (
    <main className="min-h-screen px-4 pb-8 pt-4 max-w-3xl mx-auto">
      <Header signedIn />
      <section className="mt-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-medium">Admin — Platforms</h2>
          <a href="/admin/new" className="text-sm bg-indigo-600 text-white px-3 py-1 rounded">Ajouter</a>
        </div>

        {loading && <p className="mt-3 text-sm">Chargement...</p>}
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <ul className="mt-4 space-y-3">
          {platforms.map((p) => (
            <li key={p.id} className="p-3 bg-white rounded shadow flex items-center justify-between">
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-gray-500">{p.url}</div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => toggleApprove(p)} className={`px-2 py-1 text-xs rounded ${p.approved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {p.approved ? "Approuvé" : "Approuver"}
                </button>

                <button onClick={() => remove(p)} className="px-2 py-1 text-xs rounded bg-red-100 text-red-700">
                  Supprimer
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}