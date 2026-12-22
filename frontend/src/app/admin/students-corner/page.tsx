"use client";

import React, { useEffect, useMemo, useState } from "react";

type StudentEnrollment = {
  id: string;
  productTitle: string;
  type: "course" | "mock_pack";
  grantedAt: string;
  expiresAt: string;
  source: "admin_grant" | "payment" | "coupon";
  amountPaid?: number;
  note?: string;
};

type StudentRecord = {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  targetExam: string;
  adminNote: string;
  createdAt: string;
  lastSignInAt: string | null;
  isBlocked: boolean;
  enrollments: StudentEnrollment[];
};

type FilterTab = "all" | "premium" | "free" | "expiring" | "blocked";

function isActiveEnrollment(e: StudentEnrollment): boolean {
  return new Date(e.expiresAt).getTime() > Date.now();
}

function isExpiringSoon(e: StudentEnrollment): boolean {
  const diff = new Date(e.expiresAt).getTime() - Date.now();
  return diff > 0 && diff <= 7 * 86400000;
}

function fmtDate(iso?: string | null): string {
  if (!iso) return "Never";
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

export default function StudentsCornerAdminPage() {
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Drawer state
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Grant form state
  const [grantTitle, setGrantTitle] = useState("");
  const [grantType, setGrantType] = useState<"course" | "mock_pack">("mock_pack");
  const [grantDays, setGrantDays] = useState("90");
  const [grantAmount, setGrantAmount] = useState("0");
  const [grantNote, setGrantNote] = useState("");

  // Admin note state
  const [noteDraft, setNoteDraft] = useState("");

  const selectedStudent = useMemo(
    () => students.find((s) => s.id === selectedId) || null,
    [students, selectedId]
  );

  async function fetchStudents() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/students", { cache: "no-store" });
      const data = await res.json();
      if (!data.success) {
        setErrorMsg(data.error || "Could not load students.");
        setStudents([]);
      } else {
        setStudents(Array.isArray(data.students) ? data.students : []);
      }
    } catch {
      setErrorMsg("Network error while loading students.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void fetchStudents();
  }, []);

  useEffect(() => {
    if (selectedStudent) {
      setNoteDraft(selectedStudent.adminNote || "");
    }
  }, [selectedStudent]);

  const kpis = useMemo(() => {
    let paid = 0;
    let expiring = 0;
    let blocked = 0;
    for (const s of students) {
      if (s.isBlocked) blocked++;
      const active = s.enrollments.filter(isActiveEnrollment);
      if (active.length > 0) paid++;
      if (active.some(isExpiringSoon)) expiring++;
    }
    return { total: students.length, paid, expiring, blocked };
  }, [students]);

  const visibleStudents = useMemo(() => {
    return students.filter((s) => {
      const active = s.enrollments.filter(isActiveEnrollment);
      if (filterTab === "premium" && active.length === 0) return false;
      if (filterTab === "free" && active.length > 0) return false;
      if (filterTab === "expiring" && !active.some(isExpiringSoon)) return false;
      if (filterTab === "blocked" && !s.isBlocked) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [
          s.fullName,
          s.email,
          s.phone,
          s.targetExam,
          ...s.enrollments.map((e) => e.productTitle),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [students, filterTab, searchQuery]);

  async function patchStudent(payload: Record<string, unknown>, okText: string) {
    setBusy(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/students", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!data.success) {
        setErrorMsg(data.error || "Action failed.");
      } else {
        setStatusMsg(okText);
        await fetchStudents();
      }
    } catch {
      setErrorMsg("Network error while updating student.");
    } finally {
      setBusy(false);
    }
  }

  async function handleGrant(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudent || !grantTitle.trim()) return;
    await patchStudent(
      {
        userId: selectedStudent.id,
        action: "grant",
        productTitle: grantTitle.trim(),
        type: grantType,
        validityDays: Number(grantDays) || 90,
        amountPaid: Number(grantAmount) || 0,
        note: grantNote.trim(),
      },
      `Granted "${grantTitle.trim()}" to ${selectedStudent.fullName}.`
    );
    setGrantTitle("");
    setGrantAmount("0");
    setGrantNote("");
  }

  async function handleDeleteAccount(s: StudentRecord) {
    if (!window.confirm(`Permanently delete account for ${s.email || s.fullName}? This cannot be undone.`)) {
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/admin/students?userId=${encodeURIComponent(s.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!data.success) {
        setErrorMsg(data.error || "Could not delete student.");
      } else {
        setStatusMsg(`Deleted account: ${s.email || s.fullName}`);
        if (selectedId === s.id) setSelectedId(null);
        await fetchStudents();
      }
    } catch {
      setErrorMsg("Network error while deleting student.");
    } finally {
      setBusy(false);
    }
  }

  function exportCsv() {
    const header = ["Name", "Email", "Phone", "Target Exam", "Status", "Active Plans", "Signup Date"];
    const rows = visibleStudents.map((s) => {
      const active = s.enrollments.filter(isActiveEnrollment).map((e) => e.productTitle).join(" | ");
      const status = s.isBlocked ? "Blocked" : active ? "Premium" : "Free";
      return [
        `"${(s.fullName || "").replace(/"/g, '""')}"`,
        `"${s.email}"`,
        `"${s.phone}"`,
        `"${s.targetExam}"`,
        status,
        `"${active}"`,
        fmtDate(s.createdAt),
      ].join(",");
    });
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sarjom-students-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#193326] sm:text-3xl">
            Students Corner &amp; Access CRM
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage registered students, grant or revoke premium courses &amp; mock packs, and control accounts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            disabled={visibleStudents.length === 0}
            className="rounded-xl border border-[#dce8dd] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => void fetchStudents()}
            className="rounded-xl bg-[#176b3c] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#135731]"
          >
            {loading ? "Refreshing..." : "Refresh List"}
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900">
          {statusMsg}
        </div>
      )}
      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
          {errorMsg}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Total Students</p>
          <p className="mt-2 text-3xl font-black text-[#193326]">{loading ? "—" : kpis.total}</p>
          <p className="mt-1 text-xs text-slate-500">Registered via Supabase Auth</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Active Premium</p>
          <p className="mt-2 text-3xl font-black text-[#176b3c]">{loading ? "—" : kpis.paid}</p>
          <p className="mt-1 text-xs text-emerald-700">Courses &amp; mock packs active</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Expiring Soon (7d)</p>
          <p className="mt-2 text-3xl font-black text-amber-700">{loading ? "—" : kpis.expiring}</p>
          <p className="mt-1 text-xs text-amber-700">Follow up for renewal</p>
        </div>
        <div className="rounded-2xl border border-[#dce8dd] bg-white p-5">
          <p className="text-xs font-bold uppercase text-slate-500">Blocked Accounts</p>
          <p className="mt-2 text-3xl font-black text-rose-700">{loading ? "—" : kpis.blocked}</p>
          <p className="mt-1 text-xs text-slate-500">Suspended from login</p>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#dce8dd] bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ["all", `All (${students.length})`],
              ["premium", `Premium (${kpis.paid})`],
              ["free", `Free (${Math.max(0, students.length - kpis.paid)})`],
              ["expiring", `Expiring (${kpis.expiring})`],
              ["blocked", `Blocked (${kpis.blocked})`],
            ] as [FilterTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilterTab(key)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                filterTab === key
                  ? "bg-[#176b3c] text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search name, email, phone, or course..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 outline-none focus:border-[#176b3c] focus:bg-white sm:w-72"
        />
      </div>

      {/* Directory Table */}
      <div className="overflow-hidden rounded-2xl border border-[#dce8dd] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Active Courses / Mocks</th>
                <th className="px-4 py-3">Joined / Last Login</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                    Loading registered students...
                  </td>
                </tr>
              ) : visibleStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                    No students match this filter.
                  </td>
                </tr>
              ) : (
                visibleStudents.map((s) => {
                  const active = s.enrollments.filter(isActiveEnrollment);
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900">{s.fullName}</div>
                        <div className="text-[11px] text-slate-500">{s.email || s.phone || "No contact"}</div>
                      </td>
                      <td className="px-4 py-3">
                        {s.isBlocked ? (
                          <span className="rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-rose-700">
                            Blocked
                          </span>
                        ) : active.length > 0 ? (
                          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#176b3c]">
                            Premium
                          </span>
                        ) : (
                          <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                            Free
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {active.length === 0 ? (
                          <span className="text-slate-400">No active plans</span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {active.slice(0, 2).map((enr) => (
                              <span
                                key={enr.id}
                                className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#193326]"
                              >
                                {enr.productTitle}
                              </span>
                            ))}
                            {active.length > 2 && (
                              <span className="text-[10px] font-bold text-slate-500">
                                +{active.length - 2} more
                              </span>
                            )}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-600">
                        <div>Joined: {fmtDate(s.createdAt)}</div>
                        <div className="text-slate-400">Last: {fmtDate(s.lastSignInAt)}</div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedId(s.id)}
                            className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-[#176b3c] hover:bg-emerald-100"
                          >
                            Manage Access
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void patchStudent(
                                { userId: s.id, action: "toggle_block", block: !s.isBlocked },
                                `${s.fullName} has been ${s.isBlocked ? "unblocked" : "blocked"}.`
                              )
                            }
                            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold ${
                              s.isBlocked
                                ? "border-emerald-200 bg-white text-[#176b3c] hover:bg-emerald-50"
                                : "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                            }`}
                          >
                            {s.isBlocked ? "Unblock" : "Block"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right-Side Student 360° Drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]">
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="text-lg font-black text-[#193326]">{selectedStudent.fullName}</h2>
                <p className="text-xs text-slate-500">
                  {selectedStudent.email} {selectedStudent.phone ? `• ${selectedStudent.phone}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Close ✕
              </button>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {/* Grant Course / Mock Form */}
              <form
                onSubmit={handleGrant}
                className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4"
              >
                <h3 className="text-xs font-black uppercase tracking-wider text-[#176b3c]">
                  + Grant Course or Mock Pack
                </h3>
                <input
                  type="text"
                  required
                  value={grantTitle}
                  onChange={(e) => setGrantTitle(e.target.value)}
                  placeholder="e.g. OPSC ASO Mock Series Pro"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#176b3c]"
                />
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={grantType}
                    onChange={(e) => setGrantType(e.target.value as "course" | "mock_pack")}
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold outline-none focus:border-[#176b3c]"
                  >
                    <option value="mock_pack">Mock Pack</option>
                    <option value="course">Full Course</option>
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={grantDays}
                    onChange={(e) => setGrantDays(e.target.value)}
                    placeholder="Days"
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs outline-none focus:border-[#176b3c]"
                  />
                  <input
                    type="number"
                    min={0}
                    value={grantAmount}
                    onChange={(e) => setGrantAmount(e.target.value)}
                    placeholder="₹ Paid"
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs outline-none focus:border-[#176b3c]"
                  />
                </div>
                <input
                  type="text"
                  value={grantNote}
                  onChange={(e) => setGrantNote(e.target.value)}
                  placeholder="Optional note (e.g. UPI ref / Scholarship)"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#176b3c]"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-[#176b3c] py-2 text-xs font-bold text-white hover:bg-[#135731] disabled:opacity-50"
                >
                  {busy ? "Updating..." : "Grant Access Now"}
                </button>
              </form>

              {/* Active & Past Enrollments */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                  Assigned Access ({selectedStudent.enrollments.length})
                </h3>
                {selectedStudent.enrollments.length === 0 ? (
                  <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-xs text-slate-500">
                    No courses or mock packs assigned yet.
                  </p>
                ) : (
                  selectedStudent.enrollments.map((enr) => {
                    const active = isActiveEnrollment(enr);
                    return (
                      <div
                        key={enr.id}
                        className="rounded-xl border border-slate-200 bg-white p-3 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-slate-900">{enr.productTitle}</div>
                            <div className="mt-0.5 text-[11px] text-slate-500">
                              {enr.type === "mock_pack" ? "Mock Pack" : "Course"} • Expires:{" "}
                              <span className={active ? "font-semibold text-[#176b3c]" : "font-semibold text-rose-600"}>
                                {fmtDate(enr.expiresAt)}
                              </span>
                              {enr.amountPaid ? ` • ₹${enr.amountPaid}` : ""}
                            </div>
                            {enr.note && <div className="mt-1 text-[11px] text-slate-600">Note: {enr.note}</div>}
                          </div>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              active ? "bg-emerald-100 text-[#176b3c]" : "bg-rose-100 text-rose-700"
                            }`}
                          >
                            {active ? "Active" : "Expired"}
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2 border-t border-slate-100 pt-2">
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void patchStudent(
                                {
                                  userId: selectedStudent.id,
                                  action: "extend",
                                  enrollmentId: enr.id,
                                  extraDays: 30,
                                },
                                `Extended "${enr.productTitle}" by +30 days.`
                              )
                            }
                            className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#176b3c] hover:bg-emerald-100"
                          >
                            +30 Days
                          </button>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              void patchStudent(
                                {
                                  userId: selectedStudent.id,
                                  action: "revoke",
                                  enrollmentId: enr.id,
                                },
                                `Revoked "${enr.productTitle}".`
                              )
                            }
                            className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100"
                          >
                            Revoke
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Internal Admin Note */}
              <div className="space-y-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                  Internal Admin Note
                </h3>
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write private note about this student..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs outline-none focus:border-[#176b3c] focus:bg-white"
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    void patchStudent(
                      { userId: selectedStudent.id, action: "save_note", adminNote: noteDraft },
                      "Admin note saved."
                    )
                  }
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Save Note
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 p-4">
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void patchStudent(
                    {
                      userId: selectedStudent.id,
                      action: "toggle_block",
                      block: !selectedStudent.isBlocked,
                    },
                    `${selectedStudent.fullName} ${selectedStudent.isBlocked ? "unblocked" : "blocked"}.`
                  )
                }
                className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-100"
              >
                {selectedStudent.isBlocked ? "Unblock Account" : "Block Account"}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDeleteAccount(selectedStudent)}
                className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-600 hover:text-white"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
