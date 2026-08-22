"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Mail,
  Briefcase,
  LogOut,
  Loader2,
  Trash2,
  X,
  Circle,
  CheckCircle2,
  Phone,
  Building2,
  Link as LinkIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "contacts" | "hires";

interface ContactItem {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "unread" | "read";
  createdAt: string;
}

interface HireItem {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  projectType: string;
  budget: string;
  timeline: string;
  engagementType: string;
  message: string;
  referenceLinks?: string;
  status: "unread" | "read" | "in-discussion" | "closed";
  createdAt: string;
}

const LABELS: Record<string, string> = {
  "new-website": "New website",
  "web-app": "Web application",
  "e-commerce": "E-commerce store",
  "saas-platform": "SaaS platform",
  "landing-page": "Landing page",
  redesign: "Redesign / revamp",
  maintenance: "Maintenance / support",
  other: "Other",
  "under-25k": "Under ₹25,000",
  "25k-75k": "₹25,000 – ₹75,000",
  "75k-1.5l": "₹75,000 – ₹1.5L",
  "1.5l-5l": "₹1.5L – ₹5L",
  "5l-plus": "₹5L+",
  "not-sure": "Not sure yet",
  asap: "ASAP",
  "1-2-weeks": "1–2 weeks",
  "1-month": "Within a month",
  "1-3-months": "1–3 months",
  flexible: "Flexible",
  "one-time": "One-time project",
  "part-time": "Part-time",
  "full-time": "Full-time",
  retainer: "Monthly retainer",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("contacts");
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [hires, setHires] = useState<HireItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string>("");
  const [selectedContact, setSelectedContact] = useState<ContactItem | null>(null);
  const [selectedHire, setSelectedHire] = useState<HireItem | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [meRes, contactsRes, hiresRes] = await Promise.all([
        fetch("/api/admin/me"),
        fetch("/api/admin/contacts"),
        fetch("/api/admin/hires"),
      ]);

      if (meRes.ok) {
        const me = await meRes.json();
        setEmail(me.email || "");
      }
      if (contactsRes.ok) {
        const data = await contactsRes.json();
        setContacts(data.items || []);
      }
      if (hiresRes.ok) {
        const data = await hiresRes.json();
        setHires(data.items || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const unreadContacts = useMemo(
    () => contacts.filter((c) => c.status === "unread").length,
    [contacts]
  );
  const unreadHires = useMemo(
    () => hires.filter((h) => h.status === "unread").length,
    [hires]
  );

  async function markContactRead(item: ContactItem) {
    if (item.status === "read") return;
    setContacts((prev) =>
      prev.map((c) => (c._id === item._id ? { ...c, status: "read" } : c))
    );
    await fetch("/api/admin/contacts", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, status: "read" }),
    });
  }

  async function markHireStatus(item: HireItem, status: HireItem["status"]) {
    setHires((prev) =>
      prev.map((h) => (h._id === item._id ? { ...h, status } : h))
    );
    if (selectedHire?._id === item._id) {
      setSelectedHire({ ...item, status });
    }
    await fetch("/api/admin/hires", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item._id, status }),
    });
  }

  async function deleteContact(id: string) {
    if (!confirm("Delete this message permanently?")) return;
    setContacts((prev) => prev.filter((c) => c._id !== id));
    setSelectedContact(null);
    await fetch(`/api/admin/contacts?id=${id}`, { method: "DELETE" });
  }

  async function deleteHire(id: string) {
    if (!confirm("Delete this request permanently?")) return;
    setHires((prev) => prev.filter((h) => h._id !== id));
    setSelectedHire(null);
    await fetch(`/api/admin/hires?id=${id}`, { method: "DELETE" });
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-ink-900">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-ink-600 bg-ink-900/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <p className="font-display text-base text-mist-100 sm:text-lg">
              Vasim<span className="text-brass-400">Qureshi</span>
            </p>
            <p className="font-mono-tight text-[11px] uppercase tracking-wider text-mist-600">
              Admin Panel
            </p>
          </div>
          <div className="flex items-center gap-3">
            {email && (
              <span className="hidden font-mono-tight text-xs text-mist-600 sm:inline">
                {email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-ink-600 px-3.5 py-2 font-mono-tight text-xs text-mist-400 transition-colors hover:border-brass-400/60 hover:text-brass-300"
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Tabs */}
        <div className="mb-6 flex gap-2">
          <TabButton
            active={tab === "contacts"}
            onClick={() => setTab("contacts")}
            icon={<Mail size={14} />}
            label="Contact messages"
            count={contacts.length}
            unread={unreadContacts}
          />
          <TabButton
            active={tab === "hires"}
            onClick={() => setTab("hires")}
            icon={<Briefcase size={14} />}
            label="Hire requests"
            count={hires.length}
            unread={unreadHires}
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24 text-mist-600">
            <Loader2 size={22} className="animate-spin" />
          </div>
        ) : tab === "contacts" ? (
          <ContactList
            items={contacts}
            onSelect={(item) => {
              setSelectedContact(item);
              markContactRead(item);
            }}
          />
        ) : (
          <HireList items={hires} onSelect={setSelectedHire} />
        )}
      </div>

      {selectedContact && (
        <ContactDetail
          item={selectedContact}
          onClose={() => setSelectedContact(null)}
          onDelete={() => deleteContact(selectedContact._id)}
        />
      )}

      {selectedHire && (
        <HireDetail
          item={selectedHire}
          onClose={() => setSelectedHire(null)}
          onDelete={() => deleteHire(selectedHire._id)}
          onStatusChange={(status) => markHireStatus(selectedHire, status)}
        />
      )}
    </main>
  );
}

function TabButton({
  active,
  onClick,
  icon,
  label,
  count,
  unread,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  count: number;
  unread: number;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono-tight text-xs transition-colors",
        active
          ? "border-brass-400/60 bg-ink-800 text-brass-300"
          : "border-ink-600 text-mist-400 hover:text-mist-100"
      )}
    >
      {icon}
      {label}
      <span className="text-mist-600">({count})</span>
      {unread > 0 && (
        <span className="rounded-full bg-brass-400 px-1.5 py-0.5 text-[10px] font-semibold text-ink-950">
          {unread}
        </span>
      )}
    </button>
  );
}

function ContactList({
  items,
  onSelect,
}: {
  items: ContactItem[];
  onSelect: (item: ContactItem) => void;
}) {
  if (items.length === 0) {
    return <EmptyState label="No contact messages yet." />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-600">
      {items.map((item) => (
        <button
          key={item._id}
          onClick={() => onSelect(item)}
          className="flex w-full items-start gap-3 border-b border-ink-600 bg-ink-800/40 px-4 py-4 text-left transition-colors last:border-b-0 hover:bg-ink-800"
        >
          <span className="mt-1.5">
            {item.status === "unread" ? (
              <Circle size={8} className="fill-brass-400 text-brass-400" />
            ) : (
              <span className="block h-2 w-2" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p
                className={cn(
                  "truncate text-sm",
                  item.status === "unread"
                    ? "font-semibold text-mist-100"
                    : "text-mist-200"
                )}
              >
                {item.name}{" "}
                <span className="font-normal text-mist-600">— {item.email}</span>
              </p>
              <span className="shrink-0 font-mono-tight text-[11px] text-mist-600">
                {formatDate(item.createdAt)}
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-mist-400">
              {item.subject ? `${item.subject} — ` : ""}
              {item.message}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}

function HireList({
  items,
  onSelect,
}: {
  items: HireItem[];
  onSelect: (item: HireItem) => void;
}) {
  if (items.length === 0) {
    return <EmptyState label="No hire requests yet." />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-600">
      {items.map((item) => (
        <button
          key={item._id}
          onClick={() => onSelect(item)}
          className="flex w-full items-start gap-3 border-b border-ink-600 bg-ink-800/40 px-4 py-4 text-left transition-colors last:border-b-0 hover:bg-ink-800"
        >
          <span className="mt-1.5">
            {item.status === "unread" ? (
              <Circle size={8} className="fill-signal-400 text-signal-400" />
            ) : (
              <span className="block h-2 w-2" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p
                className={cn(
                  "truncate text-sm",
                  item.status === "unread"
                    ? "font-semibold text-mist-100"
                    : "text-mist-200"
                )}
              >
                {item.name}
                {item.company && (
                  <span className="font-normal text-mist-600"> — {item.company}</span>
                )}
              </p>
              <span className="shrink-0 font-mono-tight text-[11px] text-mist-600">
                {formatDate(item.createdAt)}
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-mist-400">
              {LABELS[item.projectType] || item.projectType} · {LABELS[item.budget] || item.budget} ·{" "}
              {LABELS[item.timeline] || item.timeline}
            </p>
          </div>
          <StatusBadge status={item.status} />
        </button>
      ))}
    </div>
  );
}

function StatusBadge({ status }: { status: HireItem["status"] }) {
  const styles: Record<HireItem["status"], string> = {
    unread: "border-signal-500/40 text-signal-400",
    read: "border-ink-500 text-mist-600",
    "in-discussion": "border-brass-500/40 text-brass-300",
    closed: "border-ink-500 text-mist-800",
  };
  return (
    <span
      className={cn(
        "shrink-0 rounded-full border px-2.5 py-1 font-mono-tight text-[10px] uppercase tracking-wide",
        styles[status]
      )}
    >
      {status.replace("-", " ")}
    </span>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink-600 py-20 text-center">
      <p className="font-mono-tight text-sm text-mist-600">{label}</p>
    </div>
  );
}

function DetailShell({
  onClose,
  children,
}: {
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div
        className="h-full w-full max-w-md overflow-y-auto border-l border-ink-600 bg-ink-900 p-6 sm:p-8"
        role="dialog"
        aria-modal="true"
      >
        <button
          onClick={onClose}
          className="mb-6 flex items-center gap-1.5 font-mono-tight text-xs text-mist-500 transition-colors hover:text-mist-100"
        >
          <X size={15} /> Close
        </button>
        {children}
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="mb-4">
      <p className="mb-1 font-mono-tight text-[11px] uppercase tracking-wide text-mist-600">
        {label}
      </p>
      <p className="whitespace-pre-wrap text-sm leading-relaxed text-mist-100">{value}</p>
    </div>
  );
}

function ContactDetail({
  item,
  onClose,
  onDelete,
}: {
  item: ContactItem;
  onClose: () => void;
  onDelete: () => void;
}) {
  return (
    <DetailShell onClose={onClose}>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-lg text-mist-100">{item.name}</p>
          <a
            href={`mailto:${item.email}`}
            className="font-mono-tight text-xs text-brass-300 hover:underline"
          >
            {item.email}
          </a>
        </div>
        <CheckCircle2 size={18} className="mt-1 shrink-0 text-signal-400" />
      </div>

      <DetailRow label="Subject" value={item.subject} />
      <DetailRow label="Message" value={item.message} />
      <DetailRow label="Received" value={formatDate(item.createdAt)} />

      <div className="mt-8 flex gap-2">
        <a
          href={`mailto:${item.email}`}
          className="flex-1 rounded-full bg-brass-400 px-4 py-2.5 text-center font-mono-tight text-xs font-medium text-ink-950 transition-colors hover:bg-brass-300"
        >
          Reply by email
        </a>
        <button
          onClick={onDelete}
          className="flex items-center gap-1.5 rounded-full border border-red-900/50 px-3.5 py-2.5 font-mono-tight text-xs text-red-300 transition-colors hover:bg-red-950/30"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </DetailShell>
  );
}

function HireDetail({
  item,
  onClose,
  onDelete,
  onStatusChange,
}: {
  item: HireItem;
  onClose: () => void;
  onDelete: () => void;
  onStatusChange: (status: HireItem["status"]) => void;
}) {
  return (
    <DetailShell onClose={onClose}>
      <div className="mb-6">
        <p className="font-display text-lg text-mist-100">{item.name}</p>
        <a
          href={`mailto:${item.email}`}
          className="font-mono-tight text-xs text-brass-300 hover:underline"
        >
          {item.email}
        </a>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-mist-400">
          {item.phone && (
            <span className="flex items-center gap-1.5">
              <Phone size={12} /> {item.phone}
            </span>
          )}
          {item.company && (
            <span className="flex items-center gap-1.5">
              <Building2 size={12} /> {item.company}
            </span>
          )}
        </div>
      </div>

      <div className="mb-6">
        <p className="mb-2 font-mono-tight text-[11px] uppercase tracking-wide text-mist-600">
          Status
        </p>
        <div className="flex flex-wrap gap-2">
          {(["unread", "read", "in-discussion", "closed"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(s)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono-tight text-[11px] capitalize transition-colors",
                item.status === s
                  ? "border-brass-400/60 bg-ink-800 text-brass-300"
                  : "border-ink-600 text-mist-500 hover:text-mist-100"
              )}
            >
              {s.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      <DetailRow label="Role / title" value={item.role} />
      <DetailRow label="Project type" value={LABELS[item.projectType] || item.projectType} />
      <DetailRow label="Budget" value={LABELS[item.budget] || item.budget} />
      <DetailRow label="Timeline" value={LABELS[item.timeline] || item.timeline} />
      <DetailRow
        label="Engagement"
        value={LABELS[item.engagementType] || item.engagementType}
      />
      {item.referenceLinks && (
        <div className="mb-4">
          <p className="mb-1 flex items-center gap-1.5 font-mono-tight text-[11px] uppercase tracking-wide text-mist-600">
            <LinkIcon size={11} /> Reference links
          </p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-mist-100">
            {item.referenceLinks}
          </p>
        </div>
      )}
      <DetailRow label="Project details" value={item.message} />
      <DetailRow label="Received" value={formatDate(item.createdAt)} />

      <div className="mt-8 flex gap-2">
        <a
          href={`mailto:${item.email}`}
          className="flex-1 rounded-full bg-signal-400 px-4 py-2.5 text-center font-mono-tight text-xs font-medium text-ink-950 transition-colors hover:bg-signal-500"
        >
          Reply by email
        </a>
        <button
          onClick={onDelete}
          className="flex items-center gap-1.5 rounded-full border border-red-900/50 px-3.5 py-2.5 font-mono-tight text-xs text-red-300 transition-colors hover:bg-red-950/30"
        >
          <Trash2 size={13} /> Delete
        </button>
      </div>
    </DetailShell>
  );
}
