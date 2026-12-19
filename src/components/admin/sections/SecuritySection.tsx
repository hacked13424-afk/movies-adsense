"use client";
import { useEffect, useState } from "react";
import type { DB } from "@/lib/types";
import { changeCredentials, getUsername, resetCredentials } from "@/lib/services/auth";
import { resetDB } from "@/lib/store";
import { Btn, Card, PageHeader, TextInput, act } from "../ui";
import { toast } from "@/components/Toast";

export function SecurityCard() {
  const [cur, setCur] = useState("");
  const [user, setUser] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  useEffect(() => { getUsername().then(setUser); }, []);
  const save = async () => {
    if (pw && pw !== pw2) return toast("New passwords do not match", "err");
    const err = await changeCredentials(cur, user, pw);
    if (err) return toast(err, "err");
    setCur(""); setPw(""); setPw2("");
    toast("Credentials updated");
  };
  return (
    <Card title="Admin login & password">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Admin username" value={user} onChange={setUser} />
        <TextInput label="Current password" type="password" value={cur} onChange={setCur} />
        <TextInput label="New password" type="password" value={pw} onChange={setPw} hint="Leave blank to keep the current password (min 6 chars)" />
        <TextInput label="Confirm new password" type="password" value={pw2} onChange={setPw2} />
      </div>
      <Btn variant="primary" className="mt-4" onClick={save}>Update credentials</Btn>
    </Card>
  );
}

export default function SecuritySection({ db, onLogout }: { db: DB; onLogout: () => void }) {
  return (
    <>
      <PageHeader title="Security" desc="Change the admin login. Credentials are stored (hashed) in this browser. For true server-side security, connect the auth service to Supabase/Firebase." />
      <div className="space-y-4">
        <SecurityCard />
        <Card title="Session & danger zone">
          <div className="flex flex-wrap gap-2">
            <Btn onClick={onLogout}>Log out now</Btn>
            <Btn variant="danger" onClick={async () => { if (confirm("Reset admin login to admin / admin123?")) { await resetCredentials(); toast("Login reset to admin / admin123"); } }}>Reset login to default</Btn>
            <Btn variant="danger" onClick={() => { if (confirm(`Erase all data for “${db.settings.siteName}” and restore demo content?`)) act(resetDB, "Demo data restored"); }}>Restore demo data</Btn>
          </div>
          <p className="mt-3 text-xs text-white/40">The admin panel is only reachable by typing its URL directly — it is never linked on the public site.</p>
        </Card>
      </div>
    </>
  );
}
