"use client";

import { ChangeEvent, useEffect, useState } from "react";
import { defaultContent, Project, SiteContent } from "@/lib/content";

type Tab = "overview" | "profile" | "projects" | "skills" | "education" | "inbox";
type Message = { id: number; name: string; email: string; message: string; createdAt: string; read: boolean };
const tabs: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" }, { id: "profile", label: "Profile" }, { id: "projects", label: "Projects" }, { id: "skills", label: "Skills" }, { id: "education", label: "Education" }, { id: "inbox", label: "Inbox" },
];

export default function AdminDashboard({ userName }: { userName: string }) {
  const [tab, setTab] = useState<Tab>("overview");
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [cvStatus, setCvStatus] = useState("No new file selected");

  useEffect(() => {
    fetch("/api/content").then((r) => r.json()).then(setContent).catch(() => undefined);
    fetch("/api/messages").then((r) => r.ok ? r.json() : []).then(setMessages).catch(() => undefined);
  }, []);

  async function save() {
    setStatus("saving");
    const response = await fetch("/api/content", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(content) }).catch(() => null);
    setStatus(response?.ok ? "saved" : "error");
    if (response?.ok) setTimeout(() => setStatus("idle"), 2200);
  }

  async function uploadCv(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    setCvStatus("Uploading…"); const form = new FormData(); form.append("cv", file);
    const response = await fetch("/api/cv", { method: "PUT", body: form }).catch(() => null);
    setCvStatus(response?.ok ? `${file.name} is now live` : "Upload failed — use a PDF under 8 MB");
  }

  function updateProject(id: string, field: keyof Project, value: unknown) {
    setContent((current) => ({ ...current, projects: current.projects.map((p) => p.id === id ? { ...p, [field]: value } : p) }));
  }
  function updateProjectText(id: string, field: "title" | "summary" | "details", lang: "en" | "de", value: string) {
    setContent((current) => ({ ...current, projects: current.projects.map((p) => p.id === id ? { ...p, [field]: { ...p[field], [lang]: value } } : p) }));
  }
  function addProject() {
    const id = `project-${Date.now()}`;
    setContent((c) => ({ ...c, projects: [...c.projects, { id, slug: id, title: { en: "New project", de: "Neues Projekt" }, summary: { en: "Add a short summary.", de: "Kurze Zusammenfassung hinzufügen." }, details: { en: "Add the full case study.", de: "Vollständige Fallstudie hinzufügen." }, tech: ["Docker"], status: "upcoming", progress: 10 }] }));
  }

  return <main className="admin-shell">
    <aside className="admin-sidebar"><a href="/" className="brand">AM<span>.</span></a><div className="admin-label">CONTROL CENTER</div><nav>{tabs.map((item, index) => <button className={tab === item.id ? "active" : ""} onClick={() => setTab(item.id)} key={item.id}><span>0{index + 1}</span>{item.label}{item.id === "inbox" && messages.length > 0 && <b>{messages.length}</b>}</button>)}</nav><div className="admin-user"><i>{userName.slice(0, 1).toUpperCase()}</i><div><strong>{userName}</strong><span>Portfolio owner</span></div></div></aside>
    <section className="admin-main">
      <header><div><p>PORTFOLIO ADMIN</p><h1>{tabs.find((x) => x.id === tab)?.label}</h1></div><div><a href="/" target="_blank">View site ↗</a><button onClick={save} disabled={status === "saving"}>{status === "saving" ? "Saving…" : status === "saved" ? "Saved ✓" : status === "error" ? "Try again" : "Save changes"}</button></div></header>
      {tab === "overview" && <Overview content={content} messages={messages} cvStatus={cvStatus} uploadCv={uploadCv} />}
      {tab === "profile" && <ProfileEditor content={content} setContent={setContent} />}
      {tab === "projects" && <section className="admin-panel"><div className="panel-head"><div><span>CONTENT</span><h2>Projects & roadmap</h2></div><button onClick={addProject}>+ Add project</button></div><div className="editor-list">{content.projects.map((project) => <article className="editor-card" key={project.id}><div className="editor-card-head"><input value={project.title.en} onChange={(e) => updateProjectText(project.id, "title", "en", e.target.value)} /><select value={project.status} onChange={(e) => updateProject(project.id, "status", e.target.value)}><option value="published">Published</option><option value="upcoming">Upcoming</option></select><button className="danger" onClick={() => setContent((c) => ({ ...c, projects: c.projects.filter((p) => p.id !== project.id) }))}>Remove</button></div><label>English summary<textarea value={project.summary.en} onChange={(e) => updateProjectText(project.id, "summary", "en", e.target.value)} /></label><div className="field-row"><label>Technologies<input value={project.tech.join(", ")} onChange={(e) => updateProject(project.id, "tech", e.target.value.split(",").map((x) => x.trim()).filter(Boolean))} /></label><label>Progress<input type="number" min="0" max="100" value={project.progress} onChange={(e) => updateProject(project.id, "progress", Number(e.target.value))} /></label></div><details><summary>German & full case study</summary><label>German title<input value={project.title.de} onChange={(e) => updateProjectText(project.id, "title", "de", e.target.value)} /></label><label>German summary<textarea value={project.summary.de} onChange={(e) => updateProjectText(project.id, "summary", "de", e.target.value)} /></label><label>English details<textarea rows={5} value={project.details.en} onChange={(e) => updateProjectText(project.id, "details", "en", e.target.value)} /></label><label>German details<textarea rows={5} value={project.details.de} onChange={(e) => updateProjectText(project.id, "details", "de", e.target.value)} /></label></details></article>)}</div></section>}
      {tab === "skills" && <SkillsEditor content={content} setContent={setContent} />}
      {tab === "education" && <EducationEditor content={content} setContent={setContent} />}
      {tab === "inbox" && <section className="admin-panel"><div className="panel-head"><div><span>CONTACT</span><h2>Visitor messages</h2></div></div><div className="message-list">{messages.length ? messages.map((message) => <article key={message.id}><div><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a></div><time>{new Date(message.createdAt).toLocaleDateString()}</time><p>{message.message}</p></article>) : <div className="empty-state"><span>00</span><h3>No messages yet</h3><p>New contact-form submissions will appear here.</p></div>}</div></section>}
    </section>
  </main>;
}

function Overview({ content, messages, cvStatus, uploadCv }: { content: SiteContent; messages: Message[]; cvStatus: string; uploadCv: (event: ChangeEvent<HTMLInputElement>) => void }) {
  const published = content.projects.filter((p) => p.status === "published").length;
  return <><div className="admin-stats"><article><span>Published projects</span><strong>{published.toString().padStart(2,"0")}</strong><i>LIVE</i></article><article><span>Skills in orbit</span><strong>{content.skills.length.toString().padStart(2,"0")}</strong><i>ACTIVE</i></article><article><span>Upcoming projects</span><strong>{(content.projects.length-published).toString().padStart(2,"0")}</strong><i>ROADMAP</i></article><article><span>Messages</span><strong>{messages.length.toString().padStart(2,"0")}</strong><i>INBOX</i></article></div><section className="admin-panel"><div className="panel-head"><div><span>QUICK SETTINGS</span><h2>CV & public links</h2></div></div><div className="quick-grid"><label className="upload-zone"><b>Upload latest CV</b><span>{cvStatus}</span><input type="file" accept="application/pdf" onChange={uploadCv} /></label><div className="link-fields"><label>GitHub<input value={content.socials.github} readOnly /></label><label>LinkedIn<input value={content.socials.linkedin} readOnly /></label></div></div></section></>;
}

function ProfileEditor({ content, setContent }: { content: SiteContent; setContent: React.Dispatch<React.SetStateAction<SiteContent>> }) {
  const update = (field: string, value: string, lang?: "en" | "de") => setContent((c) => ({ ...c, profile: { ...c.profile, [field]: lang ? { ...(c.profile[field as keyof typeof c.profile] as Record<string,string>), [lang]: value } : value } }));
  return <section className="admin-panel"><div className="panel-head"><div><span>IDENTITY</span><h2>Profile & introduction</h2></div></div><div className="form-grid"><label>Full name<input value={content.profile.name} onChange={(e) => update("name", e.target.value)} /></label><label>Email<input value={content.profile.email} onChange={(e) => update("email", e.target.value)} /></label><label>Location<input value={content.profile.location} onChange={(e) => update("location", e.target.value)} /></label><label>English role<input value={content.profile.role.en} onChange={(e) => update("role", e.target.value,"en")} /></label><label>LinkedIn<input value={content.socials.linkedin} onChange={(e) => setContent((c) => ({ ...c, socials: { ...c.socials, linkedin: e.target.value } }))} /></label><label>GitHub<input value={content.socials.github} onChange={(e) => setContent((c) => ({ ...c, socials: { ...c.socials, github: e.target.value } }))} /></label><label className="wide">English intro<textarea rows={3} value={content.profile.intro.en} onChange={(e) => update("intro", e.target.value,"en")} /></label><label className="wide">English about<textarea rows={5} value={content.profile.about.en} onChange={(e) => update("about", e.target.value,"en")} /></label><label>German role<input value={content.profile.role.de} onChange={(e) => update("role", e.target.value,"de")} /></label><label>German availability<input value={content.profile.availability.de} onChange={(e) => update("availability", e.target.value,"de")} /></label><label className="wide">German intro<textarea rows={3} value={content.profile.intro.de} onChange={(e) => update("intro", e.target.value,"de")} /></label><label className="wide">German about<textarea rows={5} value={content.profile.about.de} onChange={(e) => update("about", e.target.value,"de")} /></label></div></section>;
}

function SkillsEditor({ content, setContent }: { content: SiteContent; setContent: React.Dispatch<React.SetStateAction<SiteContent>> }) {
  return <section className="admin-panel"><div className="panel-head"><div><span>ORBIT</span><h2>Skills</h2></div><button onClick={() => setContent((c) => ({ ...c, skills: [...c.skills, { id: `skill-${Date.now()}`, name: "New skill", short: "NEW", detail: { en: "Skill detail", de: "Skill-Detail" } }] }))}>+ Add skill</button></div><div className="skill-editor">{content.skills.map((skill,index) => <article key={skill.id}><span>{(index+1).toString().padStart(2,"0")}</span><input value={skill.short} maxLength={4} onChange={(e) => setContent((c) => ({ ...c, skills: c.skills.map((s) => s.id === skill.id ? { ...s, short: e.target.value } : s) }))} /><input value={skill.name} onChange={(e) => setContent((c) => ({ ...c, skills: c.skills.map((s) => s.id === skill.id ? { ...s, name: e.target.value } : s) }))} /><input value={skill.detail.en} onChange={(e) => setContent((c) => ({ ...c, skills: c.skills.map((s) => s.id === skill.id ? { ...s, detail: { ...s.detail, en: e.target.value } } : s) }))} /><button className="danger" onClick={() => setContent((c) => ({ ...c, skills: c.skills.filter((s) => s.id !== skill.id) }))}>×</button></article>)}</div></section>;
}

function EducationEditor({ content, setContent }: { content: SiteContent; setContent: React.Dispatch<React.SetStateAction<SiteContent>> }) {
  return <section className="admin-panel"><div className="panel-head"><div><span>TIMELINE</span><h2>Education</h2></div><button onClick={() => setContent((c) => ({ ...c, education: [...c.education, { id: `edu-${Date.now()}`, school: "Institution", degree: { en: "Degree", de: "Abschluss" }, period: "2026 — Present", detail: { en: "Details", de: "Details" } }] }))}>+ Add education</button></div><div className="editor-list">{content.education.map((item) => <article className="editor-card" key={item.id}><div className="field-row"><label>Institution<input value={item.school} onChange={(e) => setContent((c) => ({ ...c, education: c.education.map((x) => x.id === item.id ? { ...x, school: e.target.value } : x) }))} /></label><label>Period<input value={item.period} onChange={(e) => setContent((c) => ({ ...c, education: c.education.map((x) => x.id === item.id ? { ...x, period: e.target.value } : x) }))} /></label></div><label>English degree<input value={item.degree.en} onChange={(e) => setContent((c) => ({ ...c, education: c.education.map((x) => x.id === item.id ? { ...x, degree: { ...x.degree, en:e.target.value } } : x) }))} /></label><label>English details<textarea value={item.detail.en} onChange={(e) => setContent((c) => ({ ...c, education: c.education.map((x) => x.id === item.id ? { ...x, detail: { ...x.detail, en:e.target.value } } : x) }))} /></label><button className="danger" onClick={() => setContent((c) => ({ ...c, education: c.education.filter((x) => x.id !== item.id) }))}>Remove</button></article>)}</div></section>;
}
