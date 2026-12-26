import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Download,
  Handshake,
  Inbox,
  Layers,
  Mail,
  Newspaper,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { useRef, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { useSiteContent } from "@/context/SiteContentContext";
import {
  ENQUIRY_CATEGORIES,
  PARTNERSHIP_CATEGORIES,
  type EnquiryStatus,
  type LeadershipProfile,
  type NewsItem,
  type PartnerEntry,
  type ServiceStatus,
} from "@/data/defaultContent";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Management Content Portal | FEREX VENTURES PRIVATE LIMITED" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type TabKey =
  | "company"
  | "divisions"
  | "leadership"
  | "partnerships"
  | "news"
  | "contact"
  | "enquiries";

const TABS: { key: TabKey; label: string; icon: typeof Building2 }[] = [
  { key: "company", label: "Company & Statutory", icon: Building2 },
  { key: "divisions", label: "Business Divisions", icon: Layers },
  { key: "leadership", label: "Leadership", icon: Users },
  { key: "partnerships", label: "Partnerships", icon: Handshake },
  { key: "news", label: "News & Updates", icon: Newspaper },
  { key: "contact", label: "Contact Details", icon: Mail },
  { key: "enquiries", label: "Enquiries Inbox", icon: Inbox },
];

const STATUS_OPTIONS: EnquiryStatus[] = ["New", "In Review", "Responded", "Archived"];

function makeUid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
}

function AdminPage() {
  const {
    content,
    enquiries,
    updateContent,
    resetContent,
    updateEnquiryStatus,
    deleteEnquiry,
    exportSnapshotJson,
    importSnapshotJson,
  } = useSiteContent();

  const [tab, setTab] = useState<TabKey>("company");
  const [notice, setNotice] = useState<string | null>(null);
  const [enquiryFilter, setEnquiryFilter] = useState<string>("All");
  const fileRef = useRef<HTMLInputElement>(null);

  // Forms for adding new entities
  const [newLeader, setNewLeader] = useState({
    name: "",
    role: "",
    division: "",
    bio: "",
    expertise: "",
    photoUrl: "",
  });

  const [newPartner, setNewPartner] = useState<{
    name: string;
    category: PartnerEntry["category"];
    status: PartnerEntry["status"];
    country: string;
    description: string;
    logoUrl: string;
    websiteUrl: string;
  }>({
    name: "",
    category: "University Partnerships",
    status: "confirmed",
    country: "Poland",
    description: "",
    logoUrl: "",
    websiteUrl: "",
  });

  const [newNews, setNewNews] = useState({
    date: new Date().toISOString().slice(0, 10),
    category: "Corporate Update",
    title: "",
    summary: "",
  });

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => {
      setNotice((prev) => (prev === message ? null : prev));
    }, 3500);
  }

  function handleExportJson() {
    const blob = new Blob([exportSnapshotJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ferex-ventures-cms-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    flash("Exported CMS JSON backup.");
  }

  function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importSnapshotJson(String(reader.result ?? ""));
      if (res.ok) flash("Snapshot imported and live site updated.");
      else flash(`Import failed: ${res.error ?? "Invalid file"}`);
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function handleExportEnquiriesCsv() {
    const headers = [
      "ID",
      "Date",
      "Status",
      "Category",
      "Name",
      "Organization",
      "Email",
      "Phone",
      "Country",
      "Message",
    ];
    const escapeCsv = (val: string) => `"${val.replaceAll('"', '""').replaceAll("\n", " ")}"`;
    const rows = enquiries.map((item) =>
      [
        item.id,
        item.createdAt,
        item.status,
        item.category,
        item.name,
        item.organization,
        item.email,
        item.phone,
        item.country,
        item.message,
      ]
        .map(escapeCsv)
        .join(","),
    );
    const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ferex-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    flash("Exported enquiries CSV.");
  }

  const filteredEnquiries =
    enquiryFilter === "All"
      ? enquiries
      : enquiries.filter((item) => item.category === enquiryFilter || item.status === enquiryFilter);

  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;

  return (
    <div className="min-h-screen bg-white text-foreground">
      <SiteHeader solid />

      <main className="container-corporate pb-24 pt-28 lg:pt-32">
        <div className="flex flex-col gap-5 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="size-3.5" /> View Live Corporate Website
            </Link>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Management <span className="font-serif-accent text-primary">Content Portal</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Update company information, division descriptions, leadership profiles, verified
              partnerships, announcements, contact details, and routed enquiries. Changes reflect
              immediately in this browser with one-click JSON/CSV backup export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Download className="size-3.5" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Upload className="size-3.5" /> Import JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={handleImportFile}
            />
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Reset all CMS content to verified statutory defaults?")) {
                  resetContent();
                  flash("Reset to verified defaults.");
                }
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-blush px-4 text-xs font-semibold text-primary hover:bg-blush-deep"
            >
              <RotateCcw className="size-3.5" /> Reset Defaults
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-blush/55 px-4 py-3 text-xs">
          <span className="inline-flex items-center gap-2 font-medium text-primary">
            <ShieldCheck className="size-4 shrink-0" />
            Local browser persistence active — connect a backend database (e.g., Supabase) for
            multi-user team sync &amp; authentication in production.
          </span>
          <span className="font-semibold text-muted-foreground">
            Last updated: {content.lastUpdated}
          </span>
        </div>

        {notice && (
          <div
            role="status"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm"
          >
            <CheckCircle2 className="size-4" />
            {notice}
          </div>
        )}

        <div className="admin-grid mt-8">
          <aside className="flex flex-wrap gap-1.5 lg:sticky lg:top-24 lg:flex-col">
            {TABS.map(({ key, label, icon: Icon }) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`inline-flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                    active
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-white text-foreground/80 hover:border-primary/40 hover:bg-blush hover:text-primary"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </span>
                  {key === "enquiries" && newEnquiriesCount > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[0.62rem] font-bold ${
                        active ? "bg-white text-primary" : "bg-primary text-white"
                      }`}
                    >
                      {newEnquiriesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          <section className="rounded-3xl border border-border bg-white p-6 shadow-[0_22px_60px_-36px_rgba(90,1,34,0.14)] sm:p-8">
            {tab === "company" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Corporate Identity &amp; Statutory Records
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Changes automatically sync across the homepage, footer, and legal pages.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <CmsField
                    label="Full Legal Name"
                    value={content.corporate.legalName}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        corporate: { ...prev.corporate, legalName: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Tagline"
                    value={content.corporate.tagline}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        corporate: { ...prev.corporate, tagline: val },
                      }))
                    }
                  />
                </div>

                <CmsTextArea
                  label="Hero Subtitle"
                  rows={2}
                  value={content.corporate.heroSubtitle}
                  onChange={(val) =>
                    updateContent((prev) => ({
                      ...prev,
                      corporate: { ...prev.corporate, heroSubtitle: val },
                    }))
                  }
                />

                <CmsTextArea
                  label="Company Introduction"
                  rows={4}
                  value={content.corporate.introduction}
                  onChange={(val) =>
                    updateContent((prev) => ({
                      ...prev,
                      corporate: { ...prev.corporate, introduction: val },
                    }))
                  }
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <CmsTextArea
                    label="Vision"
                    rows={3}
                    value={content.corporate.vision}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        corporate: { ...prev.corporate, vision: val },
                      }))
                    }
                  />
                  <CmsTextArea
                    label="Mission"
                    rows={3}
                    value={content.corporate.mission}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        corporate: { ...prev.corporate, mission: val },
                      }))
                    }
                  />
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    Statutory Registration Status (GST / IEC)
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Only enter verified registration numbers issued by government authorities.
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <CmsField
                      label="GST Registration Number / Status"
                      value={content.corporate.statutory.gstStatus}
                      onChange={(val) =>
                        updateContent((prev) => ({
                          ...prev,
                          corporate: {
                            ...prev.corporate,
                            statutory: { ...prev.corporate.statutory, gstStatus: val },
                          },
                        }))
                      }
                    />
                    <CmsField
                      label="IEC Registration Number / Status"
                      value={content.corporate.statutory.iecStatus}
                      onChange={(val) =>
                        updateContent((prev) => ({
                          ...prev,
                          corporate: {
                            ...prev.corporate,
                            statutory: { ...prev.corporate.statutory, iecStatus: val },
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {tab === "divisions" && (
              <div className="space-y-8">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Business Divisions (Strictly 3 Verticals)
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Edit FEREX Education, FEREX Global Trade, and FEREX Digital copy and service
                    availability statuses.
                  </p>
                </div>

                {content.divisions.map((div, dIdx) => (
                  <div
                    key={div.id}
                    className="space-y-4 rounded-2xl border border-border bg-blush/35 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-primary">
                        {div.number} — {div.name}
                      </h3>
                      <span className="rounded-full bg-white px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-accent">
                        {div.statusLabel}
                      </span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <CmsField
                        label="Status Badge"
                        value={div.statusLabel}
                        onChange={(val) =>
                          updateContent((prev) => ({
                            ...prev,
                            divisions: prev.divisions.map((item, i) =>
                              i === dIdx ? { ...item, statusLabel: val } : item,
                            ),
                          }))
                        }
                      />
                      <CmsField
                        label="Tagline"
                        value={div.tagline}
                        onChange={(val) =>
                          updateContent((prev) => ({
                            ...prev,
                            divisions: prev.divisions.map((item, i) =>
                              i === dIdx ? { ...item, tagline: val } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                    <CmsTextArea
                      label="Division Overview"
                      rows={3}
                      value={div.overview}
                      onChange={(val) =>
                        updateContent((prev) => ({
                          ...prev,
                          divisions: prev.divisions.map((item, i) =>
                            i === dIdx ? { ...item, overview: val } : item,
                          ),
                        }))
                      }
                    />
                    <div className="space-y-2">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        Service Status Labels
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {div.services.map((svc, sIdx) => (
                          <div
                            key={svc.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-border bg-white px-3 py-2 text-xs"
                          >
                            <span className="truncate font-medium text-foreground">{svc.label}</span>
                            <select
                              value={svc.status}
                              aria-label={`Status for ${svc.label}`}
                              onChange={(e) => {
                                const nextStatus = e.target.value as ServiceStatus;
                                updateContent((prev) => ({
                                  ...prev,
                                  divisions: prev.divisions.map((item, i) =>
                                    i === dIdx
                                      ? {
                                          ...item,
                                          services: item.services.map((s, j) =>
                                            j === sIdx ? { ...s, status: nextStatus } : s,
                                          ),
                                        }
                                      : item,
                                  ),
                                }));
                              }}
                              className="rounded-lg border border-border bg-blush px-2 py-1 text-[0.68rem] font-semibold text-primary outline-none"
                            >
                              <option value="active">Active</option>
                              <option value="in-development">In Dev</option>
                              <option value="planned">Planned</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "leadership" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Leadership &amp; Management Profiles
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Publish only actual names, verified bios, and approved photograph URLs.
                  </p>
                </div>

                <div className="space-y-4">
                  {content.leadership.map((leader, idx) => (
                    <div
                      key={leader.id}
                      className="space-y-3 rounded-2xl border border-border bg-blush/30 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-base font-bold text-foreground">
                          {leader.name} · <span className="text-primary">{leader.role}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              leadership: prev.leadership.filter((item) => item.id !== leader.id),
                            }))
                          }
                          className="rounded-full p-1.5 text-muted-foreground hover:bg-white hover:text-destructive"
                          aria-label={`Remove ${leader.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <CmsField
                          label="Name"
                          value={leader.name}
                          onChange={(val) =>
                            updateContent((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx ? { ...item, name: val } : item,
                              ),
                            }))
                          }
                        />
                        <CmsField
                          label="Role / Title"
                          value={leader.role}
                          onChange={(val) =>
                            updateContent((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx ? { ...item, role: val } : item,
                              ),
                            }))
                          }
                        />
                        <CmsField
                          label="Approved Photo URL (optional)"
                          value={leader.photoUrl ?? ""}
                          onChange={(val) =>
                            updateContent((prev) => ({
                              ...prev,
                              leadership: prev.leadership.map((item, i) =>
                                i === idx
                                  ? val.trim()
                                    ? { ...item, photoUrl: val }
                                    : {
                                        id: item.id,
                                        name: item.name,
                                        role: item.role,
                                        division: item.division,
                                        bio: item.bio,
                                        expertise: item.expertise,
                                        verifiedSource: item.verifiedSource,
                                        ...(item.isPlaceholder !== undefined
                                          ? { isPlaceholder: item.isPlaceholder }
                                          : {}),
                                      }
                                  : item,
                              ),
                            }))
                          }
                        />
                      </div>
                      <CmsTextArea
                        label="Verified Biography"
                        rows={2}
                        value={leader.bio}
                        onChange={(val) =>
                          updateContent((prev) => ({
                            ...prev,
                            leadership: prev.leadership.map((item, i) =>
                              i === idx ? { ...item, bio: val } : item,
                            ),
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>

                <form
                  className="space-y-4 rounded-2xl border border-dashed border-primary/35 p-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newLeader.name.trim() || !newLeader.role.trim()) return;
                    const entry: LeadershipProfile = {
                      id: makeUid("lead"),
                      name: newLeader.name.trim(),
                      role: newLeader.role.trim(),
                      division: newLeader.division.trim() || "Management Team",
                      bio: newLeader.bio.trim(),
                      expertise: newLeader.expertise
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                      verifiedSource: "Published by Management",
                      ...(newLeader.photoUrl.trim() ? { photoUrl: newLeader.photoUrl.trim() } : {}),
                    };
                    updateContent((prev) => ({
                      ...prev,
                      leadership: [...prev.leadership, entry],
                    }));
                    setNewLeader({
                      name: "",
                      role: "",
                      division: "",
                      bio: "",
                      expertise: "",
                      photoUrl: "",
                    });
                    flash("Leadership profile added.");
                  }}
                >
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-primary">
                    <Plus className="size-4" /> Add Leadership Profile
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsField
                      label="Full Name *"
                      value={newLeader.name}
                      onChange={(val) => setNewLeader((s) => ({ ...s, name: val }))}
                    />
                    <CmsField
                      label="Title / Role *"
                      value={newLeader.role}
                      onChange={(val) => setNewLeader((s) => ({ ...s, role: val }))}
                    />
                    <CmsField
                      label="Division / Scope"
                      value={newLeader.division}
                      onChange={(val) => setNewLeader((s) => ({ ...s, division: val }))}
                    />
                    <CmsField
                      label="Expertise (comma-separated)"
                      value={newLeader.expertise}
                      onChange={(val) => setNewLeader((s) => ({ ...s, expertise: val }))}
                    />
                  </div>
                  <CmsField
                    label="Approved Photo URL (optional)"
                    value={newLeader.photoUrl}
                    onChange={(val) => setNewLeader((s) => ({ ...s, photoUrl: val }))}
                  />
                  <CmsTextArea
                    label="Verified Biography"
                    rows={2}
                    value={newLeader.bio}
                    onChange={(val) => setNewLeader((s) => ({ ...s, bio: val }))}
                  />
                  <button
                    type="submit"
                    className="btn-burgundy-sheen inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white"
                  >
                    <Plus className="size-4" /> Add Profile
                  </button>
                </form>
              </div>
            )}

            {tab === "partnerships" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Verified Partnerships Registry
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Add only verified partner names and logos, strictly separated between Confirmed
                    Agreements and Ongoing Discussions.
                  </p>
                </div>

                {content.partners.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-border bg-blush/35 p-6 text-center text-xs text-muted-foreground">
                    No partners published yet. Add verified institutions, buyers, suppliers, or
                    technology collaborators below.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {content.partners.map((partner) => (
                      <div
                        key={partner.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-blush/30 px-4 py-3"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-sm font-bold text-foreground">
                              {partner.name}
                            </p>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[0.62rem] font-bold uppercase ${
                                partner.status === "confirmed"
                                  ? "bg-primary text-white"
                                  : "border border-primary/30 bg-white text-primary"
                              }`}
                            >
                              {partner.status === "confirmed" ? "Confirmed" : "Ongoing Discussion"}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {partner.category} · {partner.country}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              partners: prev.partners.filter((p) => p.id !== partner.id),
                            }))
                          }
                          className="rounded-full p-2 text-muted-foreground hover:bg-white hover:text-destructive"
                          aria-label={`Delete ${partner.name}`}
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  className="space-y-4 rounded-2xl border border-dashed border-primary/35 p-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newPartner.name.trim()) return;
                    const entry: PartnerEntry = {
                      id: makeUid("prt"),
                      name: newPartner.name.trim(),
                      category: newPartner.category,
                      status: newPartner.status,
                      country: newPartner.country.trim() || "International",
                      description: newPartner.description.trim(),
                      ...(newPartner.logoUrl.trim() ? { logoUrl: newPartner.logoUrl.trim() } : {}),
                      ...(newPartner.websiteUrl.trim()
                        ? { websiteUrl: newPartner.websiteUrl.trim() }
                        : {}),
                    };
                    updateContent((prev) => ({
                      ...prev,
                      partners: [entry, ...prev.partners],
                    }));
                    setNewPartner({
                      name: "",
                      category: "University Partnerships",
                      status: "confirmed",
                      country: "Poland",
                      description: "",
                      logoUrl: "",
                      websiteUrl: "",
                    });
                    flash("Partner entry published.");
                  }}
                >
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-primary">
                    <Plus className="size-4" /> Add Verified Partner
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsField
                      label="Partner Name *"
                      value={newPartner.name}
                      onChange={(val) => setNewPartner((s) => ({ ...s, name: val }))}
                    />
                    <CmsField
                      label="Country"
                      value={newPartner.country}
                      onChange={(val) => setNewPartner((s) => ({ ...s, country: val }))}
                    />
                    <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                      Category
                      <select
                        value={newPartner.category}
                        onChange={(e) =>
                          setNewPartner((s) => ({
                            ...s,
                            category: e.target.value as PartnerEntry["category"],
                          }))
                        }
                        className="h-10 rounded-xl border border-border bg-white px-3 text-xs font-medium outline-none focus:border-primary"
                      >
                        {PARTNERSHIP_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className="grid gap-1.5 text-xs font-semibold text-foreground">
                      Agreement Status
                      <select
                        value={newPartner.status}
                        onChange={(e) =>
                          setNewPartner((s) => ({
                            ...s,
                            status: e.target.value as PartnerEntry["status"],
                          }))
                        }
                        className="h-10 rounded-xl border border-border bg-white px-3 text-xs font-medium outline-none focus:border-primary"
                      >
                        <option value="confirmed">Confirmed Agreement</option>
                        <option value="ongoing">Ongoing Discussion</option>
                      </select>
                    </label>
                    <CmsField
                      label="Official Logo URL (optional)"
                      value={newPartner.logoUrl}
                      onChange={(val) => setNewPartner((s) => ({ ...s, logoUrl: val }))}
                    />
                    <CmsField
                      label="Website URL (optional)"
                      value={newPartner.websiteUrl}
                      onChange={(val) => setNewPartner((s) => ({ ...s, websiteUrl: val }))}
                    />
                  </div>
                  <CmsTextArea
                    label="Description"
                    rows={2}
                    value={newPartner.description}
                    onChange={(val) => setNewPartner((s) => ({ ...s, description: val }))}
                  />
                  <button
                    type="submit"
                    className="btn-burgundy-sheen inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white"
                  >
                    <Plus className="size-4" /> Add Partner
                  </button>
                </form>
              </div>
            )}

            {tab === "news" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    News &amp; Corporate Announcements
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Manage official updates displayed on the corporate homepage.
                  </p>
                </div>

                <div className="space-y-3">
                  {content.news.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-blush/30 p-4"
                    >
                      <div>
                        <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-accent">
                          {item.date} · {item.category}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-foreground">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">{item.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            news: prev.news.filter((n) => n.id !== item.id),
                          }))
                        }
                        className="rounded-full p-2 text-muted-foreground hover:bg-white hover:text-destructive"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  className="space-y-4 rounded-2xl border border-dashed border-primary/35 p-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newNews.title.trim()) return;
                    const item: NewsItem = {
                      id: makeUid("news"),
                      date: newNews.date,
                      category: newNews.category.trim() || "Corporate Update",
                      title: newNews.title.trim(),
                      summary: newNews.summary.trim(),
                      verified: true,
                    };
                    updateContent((prev) => ({ ...prev, news: [item, ...prev.news] }));
                    setNewNews({
                      date: new Date().toISOString().slice(0, 10),
                      category: "Corporate Update",
                      title: "",
                      summary: "",
                    });
                    flash("Announcement published.");
                  }}
                >
                  <h3 className="flex items-center gap-2 font-display text-base font-bold text-primary">
                    <Plus className="size-4" /> Publish Announcement
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <CmsField
                      label="Date"
                      value={newNews.date}
                      onChange={(val) => setNewNews((s) => ({ ...s, date: val }))}
                    />
                    <CmsField
                      label="Category"
                      value={newNews.category}
                      onChange={(val) => setNewNews((s) => ({ ...s, category: val }))}
                    />
                  </div>
                  <CmsField
                    label="Headline *"
                    value={newNews.title}
                    onChange={(val) => setNewNews((s) => ({ ...s, title: val }))}
                  />
                  <CmsTextArea
                    label="Summary"
                    rows={3}
                    value={newNews.summary}
                    onChange={(val) => setNewNews((s) => ({ ...s, summary: val }))}
                  />
                  <button
                    type="submit"
                    className="btn-burgundy-sheen inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-white"
                  >
                    <Plus className="size-4" /> Publish
                  </button>
                </form>
              </div>
            )}

            {tab === "contact" && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-primary">
                    Verified Contact Information
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Leave optional fields blank until verified official emails or phone numbers are
                    confirmed by management.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <CmsField
                    label="General Corporate Email"
                    value={content.contact.corporateEmail}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, corporateEmail: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Education Partnerships Email"
                    value={content.contact.educationEmail}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, educationEmail: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Global Trade Email"
                    value={content.contact.tradeEmail}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, tradeEmail: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Digital Solutions Email"
                    value={content.contact.digitalEmail}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, digitalEmail: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Official Phone Number"
                    value={content.contact.phone}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, phone: val },
                      }))
                    }
                  />
                  <CmsField
                    label="Office Hours"
                    value={content.contact.officeHours}
                    onChange={(val) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, officeHours: val },
                      }))
                    }
                  />
                </div>
                <CmsTextArea
                  label="Registered Office Address"
                  rows={2}
                  value={content.contact.registeredOffice}
                  onChange={(val) =>
                    updateContent((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, registeredOffice: val },
                    }))
                  }
                />
              </div>
            )}

            {tab === "enquiries" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-primary">
                      Business Enquiries Inbox ({enquiries.length})
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Review submissions routed across the five official enquiry categories.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      value={enquiryFilter}
                      onChange={(e) => setEnquiryFilter(e.target.value)}
                      className="h-9 rounded-full border border-border bg-white px-3.5 text-xs font-semibold outline-none focus:border-primary"
                    >
                      <option value="All">All Enquiries</option>
                      {ENQUIRY_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          Status: {s}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={enquiries.length === 0}
                      onClick={handleExportEnquiriesCsv}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-white disabled:opacity-45"
                    >
                      <Download className="size-3.5" /> Export CSV
                    </button>
                  </div>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-border bg-blush/35 p-8 text-center text-xs text-muted-foreground">
                    No matching enquiries in this inbox yet. Submissions sent via the corporate
                    contact form appear here instantly.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {filteredEnquiries.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-border bg-blush/25 p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-primary">
                                {item.category}
                              </span>
                              <span className="text-[0.68rem] text-muted-foreground">
                                {new Date(item.createdAt).toLocaleString()}
                              </span>
                            </div>
                            <h3 className="mt-2 font-display text-base font-bold text-foreground">
                              {item.name}
                              {item.organization ? ` — ${item.organization}` : ""}
                            </h3>
                            <p className="text-xs text-muted-foreground">
                              {item.email}
                              {item.phone ? ` · ${item.phone}` : ""}
                              {item.country ? ` · ${item.country}` : ""}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                updateEnquiryStatus(item.id, e.target.value as EnquiryStatus)
                              }
                              aria-label={`Status for enquiry from ${item.name}`}
                              className="h-8 rounded-full border border-border bg-white px-3 text-[0.7rem] font-semibold text-primary outline-none"
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => deleteEnquiry(item.id)}
                              className="rounded-full p-1.5 text-muted-foreground hover:bg-white hover:text-destructive"
                              aria-label={`Delete enquiry from ${item.name}`}
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                        </div>
                        <p className="mt-3 border-t border-border/70 pt-3 text-sm leading-relaxed text-foreground/90">
                          {item.message}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function CmsField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1.5 text-xs font-semibold text-foreground">
      {label}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-xl border border-border bg-white px-3.5 text-xs font-normal text-foreground outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}

function CmsTextArea({
  label,
  value,
  rows = 3,
  onChange,
}: {
  label: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1.5 text-xs font-semibold text-foreground">
      {label}
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-border bg-white p-3.5 text-xs font-normal leading-relaxed text-foreground outline-none transition-colors focus:border-primary"
      />
    </label>
  );
}
