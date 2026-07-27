"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Edit3, LogOut, X, RefreshCw, Save } from "lucide-react";
import WashiTape from "@/components/ui/WashiTape";
import { ProjectData } from "@/data/projects";

import ConfigEditor from "./ConfigEditor";

export default function DashboardClient() {
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"projects" | "config">("projects");
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const router = useRouter();

  // Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"web" | "ai" | "data">("web");
  const [categoryLabel, setCategoryLabel] = useState("");
  const [color, setColor] = useState<ProjectData["color"]>("bg-accent-blue");
  const [techStackInput, setTechStackInput] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [featuresInput, setFeaturesInput] = useState("");
  const [illustrationKey, setIllustrationKey] = useState<ProjectData["illustrationKey"]>("generic");
  const [github, setGithub] = useState("");

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (res.ok) {
        setProjects(data);
      } else {
        setError("Failed to load projects");
      }
    } catch (e) {
      setError("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/logout", { method: "POST" });
      if (res.ok) {
        router.push("/admin");
        router.refresh();
      }
    } catch (e) {
      console.error("Logout failed");
    }
  };

  const resetForm = () => {
    setTitle("");
    setCategory("web");
    setCategoryLabel("");
    setColor("bg-accent-blue");
    setTechStackInput("");
    setProblem("");
    setSolution("");
    setFeaturesInput("");
    setIllustrationKey("generic");
    setGithub("");
    setEditingId(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const openEditModal = (proj: ProjectData) => {
    setEditingId(proj.id);
    setTitle(proj.title);
    setCategory(proj.category);
    setCategoryLabel(proj.categoryLabel);
    setColor(proj.color);
    setTechStackInput(proj.techStack.join(", "));
    setProblem(proj.problem);
    setSolution(proj.solution);
    setFeaturesInput(proj.features.join("\n"));
    setIllustrationKey(proj.illustrationKey);
    setGithub(proj.github);
    setModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/projects/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchProjects();
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Something went wrong");
    } finally {
      setActionLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);

    const techStack = techStackInput.split(",").map((s) => s.trim()).filter(Boolean);
    const features = featuresInput.split("\n").map((s) => s.trim()).filter(Boolean);

    const payload = {
      title,
      category,
      categoryLabel,
      color,
      techStack,
      problem,
      solution,
      features,
      illustrationKey,
      github,
    };

    try {
      const url = editingId ? `/api/projects/${editingId}` : "/api/projects";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setModalOpen(false);
        resetForm();
        fetchProjects();
      } else {
        const d = await res.json();
        alert(d.error || "Save failed");
      }
    } catch (e) {
      alert("Something went wrong");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-grid-paper py-12 px-6">
      
      {/* Header bar */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 border-b border-black/10 pb-6 mb-12">
        <div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-text-nearblack">
            Portfolio Admin Dashboard
          </h1>
          <p className="font-handwriting text-lg text-text-nearblack/50 mt-1">
            manage your projects dynamically in MongoDB.
          </p>
        </div>
        
        <div className="flex gap-4">
          {activeWorkspaceTab === "projects" && (
            <button
              onClick={openAddModal}
              className="px-5 py-2.5 bg-text-nearblack hover:bg-black text-bg-warm font-semibold rounded-lg shadow-sm hover:shadow transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer animate-fade-in"
            >
              <Plus className="w-4 h-4" />
              Add Project
            </button>
          )}
          
          <button
            onClick={handleLogout}
            className="px-4 py-2.5 bg-white border border-black/10 hover:border-black text-text-nearblack font-semibold rounded-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Workspace Tab Selector */}
      <div className="max-w-5xl mx-auto mb-8 flex gap-3">
        <button
          onClick={() => setActiveWorkspaceTab("projects")}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
            activeWorkspaceTab === "projects"
              ? "bg-text-nearblack text-bg-warm border-transparent shadow-sm"
              : "bg-white border-black/10 hover:bg-black/5 text-text-nearblack/75"
          }`}
        >
          📂 Manage Projects
        </button>
        <button
          onClick={() => setActiveWorkspaceTab("config")}
          className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
            activeWorkspaceTab === "config"
              ? "bg-text-nearblack text-bg-warm border-transparent shadow-sm"
              : "bg-white border-black/10 hover:bg-black/5 text-text-nearblack/75"
          }`}
        >
          ⚙ Edit Portfolio Settings
        </button>
      </div>

      {/* Projects List Container or Config Editor Panel */}
      <div className="max-w-5xl mx-auto">
        {activeWorkspaceTab === "config" ? (
          <ConfigEditor />
        ) : loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-text-nearblack/50">
            <RefreshCw className="w-8 h-8 animate-spin mb-2" />
            <p className="font-handwriting text-lg">reading documents...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-red-500 font-bold font-sans">
            ⚠ {error}
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20 bg-white border border-dashed border-black/15 rounded-lg font-handwriting text-xl text-text-nearblack/50">
            No projects in database. Tap &quot;Add Project&quot; to seed!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, idx) => (
              <div
                key={proj.id}
                className={`relative p-6 pt-10 border border-black/10 rounded-lg shadow-sm hover:shadow-[3px_6px_16px_rgba(0,0,0,0.03)] transition-all duration-200 ${proj.color}`}
              >
                {/* Visual pin tape */}
                <WashiTape color="bg-white/45" className="top-[-10px] left-10 w-20 h-6" angle={-2} />
                
                <div className="flex justify-between items-start gap-4 mb-4 pb-2 border-b border-black/[0.06]">
                  <div>
                    <span className="px-2 py-0.5 bg-white border border-black/15 rounded-full text-[10px] font-bold uppercase tracking-wider block w-fit mb-1">
                      {proj.categoryLabel}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-text-nearblack leading-tight">
                      {proj.title}
                    </h3>
                  </div>
                  
                  {/* Actions buttons */}
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => openEditModal(proj)}
                      className="p-2 bg-white/80 hover:bg-white border border-black/15 hover:border-black/30 rounded text-text-nearblack cursor-pointer shadow-xs"
                      title="Edit"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      disabled={actionLoading}
                      onClick={() => handleDelete(proj.id)}
                      className="p-2 bg-white/80 hover:bg-red-50 border border-black/15 hover:border-red-200 rounded text-red-600 disabled:opacity-55 cursor-pointer shadow-xs"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 text-xs font-sans text-text-nearblack/90">
                  <p><strong>Tech Stack:</strong> {proj.techStack.join(", ")}</p>
                  <p className="line-clamp-2"><strong>Challenge:</strong> {proj.problem}</p>
                  <p className="line-clamp-2"><strong>Solution:</strong> {proj.solution}</p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Editor Modal Overlay */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-xs overflow-y-auto">
          
          <div className="relative w-full max-w-2xl bg-white border border-black/10 rounded-lg shadow-2xl p-8 overflow-y-auto max-h-[90vh]">
            
            {/* Bindings ring decoration */}
            <div className="absolute top-0 left-0 right-0 h-4 bg-accent-blue/15 flex justify-around px-8 border-b border-black/5 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-3 h-5 bg-[#FAF8F4] border border-black/10 rounded-full translate-y-[-10px]" />
              ))}
            </div>

            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-black/5 text-text-nearblack/60 hover:text-black cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="font-serif text-2xl font-bold text-text-nearblack mb-6 pt-4">
              {editingId ? "Edit Project Details" : "Add New Project"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Row 1: Title & Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Project Title:
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Quick Commerce Website"
                    required
                    className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-sans text-sm py-1 bg-transparent"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Filter Category:
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full border-b-2 border-black/10 focus:border-accent-blue outline-none font-sans text-sm py-1 bg-transparent cursor-pointer"
                  >
                    <option value="web">Full-Stack (MERN)</option>
                    <option value="ai">AI / NLP</option>
                    <option value="data">Data &amp; Analytics</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Tag Label & Card Color */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Top Category Tag Label:
                  </label>
                  <input
                    type="text"
                    value={categoryLabel}
                    onChange={(e) => setCategoryLabel(e.target.value)}
                    placeholder="e.g. MERN Stack & AI Assisted"
                    required
                    className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-sans text-sm py-1 bg-transparent"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Card Background Color:
                  </label>
                  <select
                    value={color}
                    onChange={(e) => setColor(e.target.value as any)}
                    className="w-full border-b-2 border-black/10 focus:border-accent-blue outline-none font-sans text-sm py-1 bg-transparent cursor-pointer"
                  >
                    <option value="bg-accent-blue">Soft Blue</option>
                    <option value="bg-accent-pink">Soft Pink</option>
                    <option value="bg-accent-green">Soft Green</option>
                    <option value="bg-accent-yellow">Soft Yellow</option>
                    <option value="bg-accent-lavender">Soft Lavender</option>
                    <option value="bg-accent-cream">Soft Cream</option>
                  </select>
                </div>
              </div>

              {/* Input: Tech Stack & GitHub */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Tech Stack (comma separated):
                  </label>
                  <input
                    type="text"
                    value={techStackInput}
                    onChange={(e) => setTechStackInput(e.target.value)}
                    placeholder="React.js, Node.js, Express.js"
                    required
                    className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-sans text-sm py-1 bg-transparent"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    GitHub Repository Link:
                  </label>
                  <input
                    type="url"
                    value={github}
                    onChange={(e) => setGithub(e.target.value)}
                    placeholder="https://github.com/..."
                    required
                    className="w-full border-b-2 border-black/10 focus:border-accent-blue outline-none font-sans text-sm py-1 bg-transparent"
                  />
                </div>
              </div>

              {/* Input: Illustration & Challenge */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Illustration Graphic type:
                  </label>
                  <select
                    value={illustrationKey}
                    onChange={(e) => setIllustrationKey(e.target.value as any)}
                    className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-sans text-sm py-1 bg-transparent cursor-pointer"
                  >
                    <option value="commerce">Quick Commerce (Shopping Cart)</option>
                    <option value="chatbot">AI Chatbot (Conversational Bubbles)</option>
                    <option value="f1">F1 Telemetry (Racetrack chart)</option>
                    <option value="sql">SQL Analytics (Database Cylinders)</option>
                    <option value="generic">Generic (Brackets / Code syntax)</option>
                  </select>
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    The Challenge (Problem):
                  </label>
                  <textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="What friction did this solve?"
                    required
                    rows={2}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none font-sans text-sm"
                  />
                </div>
              </div>

              {/* Input: Solution & Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    The Build (Solution):
                  </label>
                  <textarea
                    value={solution}
                    onChange={(e) => setSolution(e.target.value)}
                    placeholder="How did you solve it?"
                    required
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none font-sans text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
                    Implementations list (one per line):
                  </label>
                  <textarea
                    value={featuresInput}
                    onChange={(e) => setFeaturesInput(e.target.value)}
                    placeholder="Designed clean schemas&#10;Built responsive filters&#10;Added auth guards"
                    required
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none font-sans text-sm"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="flex justify-end gap-4 pt-4 border-t border-black/5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-black/10 rounded hover:bg-black/5 text-text-nearblack font-semibold text-sm transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-6 py-2 bg-text-nearblack hover:bg-black text-bg-warm rounded font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  <Save className="w-4 h-4" />
                  Save Project
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </main>
  );
}
