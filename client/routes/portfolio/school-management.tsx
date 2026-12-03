import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Search, Users, CalendarCheck, CreditCard, BookOpen } from "lucide-react";
import { useState } from "react";

import { PORTFOLIO_NAME } from "@/lib/portfolio-contact";

export const Route = createFileRoute("/portfolio/school-management")({
  head: () => ({ meta: [{ title: `School Management UI | ${PORTFOLIO_NAME}` }] }),
  component: SchoolManagementPage,
});

const stats = [
  { label: "Total Students", value: "1,248", icon: Users },
  { label: "Teachers", value: "64", icon: BookOpen },
  { label: "Classes", value: "32", icon: GraduationCap },
  { label: "Fees Collected", value: "₹8.4L", icon: CreditCard },
];

const students = [
  { id: "S001", name: "Aarav Sharma", class: "10-A", attendance: "96%", fees: "Paid" },
  { id: "S002", name: "Diya Patel", class: "9-B", attendance: "92%", fees: "Pending" },
  { id: "S003", name: "Rohan Mehta", class: "11-C", attendance: "88%", fees: "Paid" },
  { id: "S004", name: "Sara Khan", class: "8-A", attendance: "98%", fees: "Paid" },
  { id: "S005", name: "Vihaan Reddy", class: "12-B", attendance: "90%", fees: "Pending" },
];

function SchoolManagementPage() {
  const [query, setQuery] = useState("");
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) || s.id.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="eyebrow text-gold">Showcase · React UI only</p>
          <h1 className="display-title mt-4 text-4xl sm:text-5xl">School Management System</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/70">
            A frontend-only dashboard demo. No backend, no data persistence — display only.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                <s.icon className="size-4 text-accent" />
              </div>
              <p className="mt-3 font-serif text-3xl">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="border border-border bg-card">
          <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-accent" />
              <h2 className="font-serif text-2xl">Student Records</h2>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search students..."
                className="min-h-10 w-full border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-accent sm:w-64"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-5 py-3 text-left">ID</th>
                  <th className="px-5 py-3 text-left">Name</th>
                  <th className="px-5 py-3 text-left">Class</th>
                  <th className="px-5 py-3 text-left">Attendance</th>
                  <th className="px-5 py-3 text-left">Fees</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t border-border">
                    <td className="px-5 py-3 font-mono text-xs">{s.id}</td>
                    <td className="px-5 py-3">{s.name}</td>
                    <td className="px-5 py-3">{s.class}</td>
                    <td className="px-5 py-3">{s.attendance}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-block px-2 py-1 text-xs ${
                          s.fees === "Paid"
                            ? "bg-emerald-500/15 text-emerald-600"
                            : "bg-amber-500/15 text-amber-600"
                        }`}
                      >
                        {s.fees}
                      </span>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-muted-foreground">
                      No students found.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <CalendarCheck className="size-5 text-accent" />
              <h3 className="font-serif text-xl">Attendance (This Week)</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {["Mon 94%", "Tue 91%", "Wed 96%", "Thu 89%", "Fri 93%"].map((d) => (
                <li key={d} className="flex items-center justify-between border-b border-border py-2 last:border-0">
                  <span className="text-muted-foreground">{d.split(" ")[0]}</span>
                  <span className="font-medium">{d.split(" ")[1]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-border bg-card p-5">
            <div className="flex items-center gap-2">
              <CreditCard className="size-5 text-accent" />
              <h3 className="font-serif text-xl">Fee Status</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { label: "Paid", value: "980", color: "bg-emerald-500" },
                { label: "Pending", value: "268", color: "bg-amber-500" },
              ].map((f) => (
                <li key={f.label} className="flex items-center justify-between border-b border-border py-2 last:border-0">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className={`size-2 rounded-full ${f.color}`} /> {f.label}
                  </span>
                  <span className="font-medium">{f.value} students</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}