import type { NextApiRequest, NextApiResponse } from "next";
import { supabaseAdmin } from "../../../lib/supabaseAdmin";

/**
 * API Admin pour gérer les platforms.
 * Méthodes supportées:
 *  - GET : lister (optionnel: ?approved=true/false)
 *  - POST : créer
 *  - PUT : mettre à jour (body.id requis)
 *  - DELETE : supprimer (body.id requis)
 *
 * Attention : cette route doit rester serveur-side (utilise SUPABASE_SERVICE_ROLE).
 */

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!process.env.SUPABASE_SERVICE_ROLE) {
    return res.status(403).json({ error: "Service role key not configured." });
  }

  try {
    if (req.method === "GET") {
      const { approved } = req.query;
      let query = supabaseAdmin.from("platforms").select("*").order("created_at", { ascending: false });
      if (approved === "true") query = query.eq("approved", true);
      if (approved === "false") query = query.eq("approved", false);
      const { data, error } = await query;
      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json(data);
    }

    if (req.method === "POST") {
      const payload = req.body;
      const { data, error } = await supabaseAdmin.from("platforms").insert([payload]).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(201).json(data);
    }

    if (req.method === "PUT") {
      const payload = req.body;
      if (!payload.id) return res.status(400).json({ error: "Missing id in body." });
      const { id, ...changes } = payload;
      const { data, error } = await supabaseAdmin.from("platforms").update(changes).eq("id", id).select().single();
      if (error) return res.status(500).json({ error: error.message });
      return res.status(200).json(data);
    }

    if (req.method === "DELETE") {
      const { id } = req.body;
      if (!id) return res.status(400).json({ error: "Missing id in body." });
      const { error } = await supabaseAdmin.from("platforms").delete().eq("id", id);
      if (error) return res.status(500).json({ error: error.message });
      return res.status(204).end();
    }

    res.setHeader("Allow", ["GET", "POST", "PUT", "DELETE"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Unexpected error" });
  }
}