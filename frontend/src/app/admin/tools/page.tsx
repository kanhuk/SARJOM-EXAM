"use client";

import React, { useEffect, useState } from "react";

export default function AdminHealthBackupPage() {
  const [audit, setAudit] = useState<{
    totalDbRecords: number;
    dbPyqCount: number;
    dbMockCount: number;
    incompleteOptionExpCount: number;
  } | null>(null);
  const [backupRows, setBackupRows] = useState<unknown[]>([]);
  const [restoreJson, setRestoreJson] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function loadAudit() {
    const res = await fetch("/api/admin/health-backup", { cache: "no-store" });
    const data = await res.json();
    if (data.success) {
      setAudit(data.audit);
      setBackupRows(data.backupPayload || []);
    }
  }

  useEffect(() => {
    void loadAudit();
  }, []);

  async function runAutoFix() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/health-backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "autofix_explanations" }),
      });
      const data = await res.json();
      if (data.success) {
        setMsg({ ok: true, text: `Auto-filled 4 option explanations for ${data.fixedCount} PYQ records!` });
        await loadAudit();
      }
    } finally {
      setBusy(false);
    }
  }

  function downloadBackup() {
    const blob = new Blob([JSON.stringify(backupRows, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sarjom-exam-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function restoreBackup() {
    setBusy(true);
    setMsg(null);
    try {
      const records = JSON.parse(restoreJson);
      const res = await fetch("/api/admin/health-backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "restore_backup", records }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Restore failed.");
      setMsg({ ok: true, text: `Restored ${data.restoredCount} records into live database!` });
      setRestoreJson("");
      await loadAudit();
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Invalid backup JSON." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            Content Health &amp; Database Backup
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Scan question quality, auto-fill missing 4-option explanations, and export or restore full database backups.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-start gap-2 border-b border-[#dce8dd] pb-3">
          <span className="rounded-xl bg-[#176b3c] px-4 py-2 text-xs font-bold text-white shadow-xs">
            Quality Auto-Fixer &amp; JSON Backup
          </span>
        </div>
      </div>

      {msg && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
            msg.ok ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-rose-300 bg-rose-50 text-rose-900"
          }`}
        >
          {msg.text}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold text-slate-500">Total Live DB Records</p>
          <p className="mt-2 text-3xl font-black text-[#142b20]">{audit?.totalDbRecords ?? "—"}</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold text-slate-500">Custom / Edited PYQs</p>
          <p className="mt-2 text-3xl font-black text-[#176b3c]">{audit?.dbPyqCount ?? "—"}</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold text-slate-500">Custom / Edited Mocks</p>
          <p className="mt-2 text-3xl font-black text-teal-700">{audit?.dbMockCount ?? "—"}</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold text-slate-500">Missing Option Explanations</p>
          <p className="mt-2 text-3xl font-black text-amber-600">{audit?.incompleteOptionExpCount ?? "—"}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-[#dce8dd] bg-white p-6">
          <h2 className="text-base font-extrabold text-[#193326]">1-Click Quality Auto-Fixer & Export</h2>
          <p className="text-xs leading-6 text-slate-600">
            Automatically scans all database PYQs and generates complete 4-option distractor explanations wherever missing.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              disabled={busy}
              onClick={() => void runAutoFix()}
              className="rounded-xl bg-[#176b3c] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#135731]"
            >
              {busy ? "Scanning..." : "Auto-Fix Missing Option Explanations"}
            </button>
            <button
              type="button"
              onClick={downloadBackup}
              className="rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-white"
            >
              Download Full .JSON Backup ({backupRows.length} items)
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-[#dce8dd] bg-white p-6">
          <h2 className="text-base font-extrabold text-[#193326]">Restore From Backup JSON</h2>
          <textarea
            rows={5}
            value={restoreJson}
            onChange={(e) => setRestoreJson(e.target.value)}
            placeholder="Paste previously exported sarjom-exam-backup.json array here..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 font-mono text-xs"
          />
          <button
            type="button"
            disabled={busy || !restoreJson.trim()}
            onClick={() => void restoreBackup()}
            className="rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-40"
          >
            Restore Records to Live DB
          </button>
        </div>
      </div>
    </div>
  );
}