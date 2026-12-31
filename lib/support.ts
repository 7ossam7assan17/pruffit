"use client";

import { deviceId } from "./device";
import { supabase } from "./supabase";

// Support messages: a student writes from inside the platform, the row lands in
// the database, and the author reads it in /panel. The screenshot travels with
// the row as a small picture, so nothing extra has to be hosted.

export interface SupportInput {
  name: string;
  contact: string;
  body: string;
  shot?: string | null;
  page?: string | null;
  email?: string | null;
}

export interface SupportRow {
  id: string;
  name: string;
  contact: string;
  body: string;
  shot: string | null;
  page: string | null;
  email: string | null;
  status: "new" | "replied";
  created_at: string;
  replied_at: string | null;
}

export async function sendSupport(input: SupportInput): Promise<{ ok: boolean; reason?: string }> {
  const sb = supabase();
  if (!sb) return { ok: false, reason: "no-db" };
  const { error } = await sb.from("support_messages").insert({
    name: input.name.trim(),
    contact: input.contact.trim(),
    body: input.body.trim(),
    shot: input.shot ?? null,
    page: input.page ?? (typeof window === "undefined" ? null : window.location.pathname),
    device: deviceId(),
    email: input.email ?? null,
  });
  if (!error) return { ok: true };
  return { ok: false, reason: error.message };
}

export async function listSupport(): Promise<SupportRow[]> {
  const sb = supabase();
  if (!sb) return [];
  const { data, error } = await sb
    .from("support_messages")
    .select("id,name,contact,body,shot,page,email,status,created_at,replied_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error || !data) return [];
  return data as SupportRow[];
}

export async function setSupportStatus(id: string, status: "new" | "replied"): Promise<boolean> {
  const sb = supabase();
  if (!sb) return false;
  const { error } = await sb
    .from("support_messages")
    .update({ status, replied_at: status === "replied" ? new Date().toISOString() : null })
    .eq("id", id);
  return !error;
}

export const SUPPORT_WHATSAPP = "201027806877";
export const SUPPORT_WHATSAPP_LABEL = "+20 102 780 6877";
