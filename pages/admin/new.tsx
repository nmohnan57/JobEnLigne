import React, { useState } from "react";
import Header from "../../components/Header";
import { useRouter } from "next/router";

export default function NewPlatform() {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [type, setType] = useState("");
  const [tags, setTags] = useState("");
  const [isAffiliate, setIsAffiliate] = useState(false);
  const [affiliateUrl, setAffiliateUrl] = useState("");
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      url,
      type,
      tags: tags ? tags.split(",").map(t => t.trim()) : [],
      is_affiliate: isAffiliate,
      affiliate_url: affiliateUrl,
      approved: false
    };
    await fetch("/api/admin/platforms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    router.push("/admin");
  };

  return (
    <main className="min-h-screen px-4 pb-8 pt-4 max-w-3xl mx-auto">
      <Header signedIn />
      <section className="mt-4 bg-white p-4 rounded shadow">
        <h2 className="text-lg font-medium mb-2">Ajouter une plateforme</h2>

        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-xs">Nom</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>

          <div>
            <label className="text-xs">URL</label>
            <input required value={url} onChange={(e) => setUrl(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>

          <div>
            <label className="text-xs">Type</label>
            <input value={type} onChange={(e) => setType(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>

          <div>
            <label className="text-xs">Tags (séparés par des virgules)</label>
            <input value={tags} onChange={(e) => setTags(e.target.value)} className="w-full border rounded px-2 py-2" />
          </div>

          <div className="flex items-center gap-2">
            <input id="aff" type="checkbox" checked={isAffiliate} onChange={(e) => setIsAffiliate(e.target.checked)} />
            <label htmlFor="aff" className="text-xs">Affilié</label>
          </div>

          {isAffiliate && (
            <div>
              <label className="text-xs">URL d'affiliation</label>
              <input value={affiliateUrl} onChange={(e) => setAffiliateUrl(e.target.value)} className="w-full border rounded px-2 py-2" />
            </div>
          )}

          <div className="flex gap-2">
            <button type="submit" className="bg-indigo-600 text-white px-3 py-2 rounded">Ajouter</button>
            <a href="/admin" className="px-3 py-2 rounded border">Annuler</a>
          </div>
        </form>
      </section>
    </main>
  );
}