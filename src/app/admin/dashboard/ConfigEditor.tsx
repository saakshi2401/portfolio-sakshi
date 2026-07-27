"use client";
import React, { useState, useEffect } from "react";
import { Save, Plus, Trash2, ArrowUp, ArrowDown, Edit3, Check, RefreshCw } from "lucide-react";
import WashiTape from "@/components/ui/WashiTape";
import { PortfolioConfig, ExperienceConfigItem, SkillCategoryConfigItem, RabbitHoleItem } from "@/data/portfolioConfig";

export default function ConfigEditor() {
  const [config, setConfig] = useState<PortfolioConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Active sub-tabs inside the config editor
  const [subTab, setSubTab] = useState<"heroAbout" | "experience" | "skills" | "sideQuest" | "socials">("heroAbout");

  // Fetch current config
  const fetchConfig = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/config");
      if (res.ok) {
        const data = await res.json();
        setConfig(data);
      } else {
        setError("Failed to load portfolio settings");
      }
    } catch (err) {
      setError("An error occurred while fetching settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        const d = await res.json();
        setError(d.error || "Failed to save portfolio settings");
      }
    } catch (err) {
      setError("Network error occurred while saving");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-text-nearblack/50">
        <RefreshCw className="w-8 h-8 animate-spin mb-2" />
        <p className="font-handwriting text-lg">reading configuration...</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="text-center py-20 text-red-500 font-bold font-sans">
        ⚠ {error || "No configuration found"}
      </div>
    );
  }

  // Value mutation wrappers
  const updateHero = (key: keyof typeof config.hero, val: any) => {
    setConfig({
      ...config,
      hero: { ...config.hero, [key]: val },
    });
  };

  const updateAbout = (key: keyof typeof config.about, val: any) => {
    setConfig({
      ...config,
      about: { ...config.about, [key]: val },
    });
  };

  const updateCurrentlyBuilding = (key: keyof typeof config.currentlyBuilding, val: any) => {
    setConfig({
      ...config,
      currentlyBuilding: { ...config.currentlyBuilding, [key]: val },
    });
  };

  const updatePlayground = (key: keyof typeof config.playground, val: any) => {
    setConfig({
      ...config,
      playground: { ...config.playground, [key]: val },
    });
  };

  const updateContact = (key: keyof typeof config.contact, val: any) => {
    setConfig({
      ...config,
      contact: { ...config.contact, [key]: val },
    });
  };

  // Helper arrays update functions
  const addExperience = () => {
    const newItem: ExperienceConfigItem = {
      id: `exp-${Date.now()}`,
      role: "New Role",
      company: "New Company",
      duration: "Duration",
      location: "Location",
      points: ["First achievement point."],
      color: "green",
      rotation: 1,
    };
    setConfig({
      ...config,
      experiences: [...config.experiences, newItem],
    });
  };

  const removeExperience = (idx: number) => {
    const newList = [...config.experiences];
    newList.splice(idx, 1);
    setConfig({ ...config, experiences: newList });
  };

  const updateExperienceItem = (idx: number, key: keyof ExperienceConfigItem, val: any) => {
    const newList = [...config.experiences];
    newList[idx] = { ...newList[idx], [key]: val };
    setConfig({ ...config, experiences: newList });
  };

  const moveExperience = (idx: number, dir: "up" | "down") => {
    const newList = [...config.experiences];
    const targetIdx = dir === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= newList.length) return;
    const temp = newList[idx];
    newList[idx] = newList[targetIdx];
    newList[targetIdx] = temp;
    setConfig({ ...config, experiences: newList });
  };

  // Skills helpers
  const addSkillCategory = () => {
    const newCat: SkillCategoryConfigItem = {
      title: "New Category",
      skills: ["Skill 1", "Skill 2"],
      color: "blue",
    };
    setConfig({
      ...config,
      skills: [...config.skills, newCat],
    });
  };

  const removeSkillCategory = (idx: number) => {
    const newList = [...config.skills];
    newList.splice(idx, 1);
    setConfig({ ...config, skills: newList });
  };

  const updateSkillCategoryItem = (idx: number, key: keyof SkillCategoryConfigItem, val: any) => {
    const newList = [...config.skills];
    newList[idx] = { ...newList[idx], [key]: val };
    setConfig({ ...config, skills: newList });
  };

  // Rabbit Holes helpers
  const addRabbitHole = () => {
    const newItem: RabbitHoleItem = {
      id: `hole-${Date.now()}`,
      num: `0${config.playground.rabbitHoles.length + 1}`,
      tag: "New Rabbit Hole",
      colorClass: "text-accent-pink",
      description: "Brief description of the side quest topic.",
    };
    setConfig({
      ...config,
      playground: {
        ...config.playground,
        rabbitHoles: [...config.playground.rabbitHoles, newItem],
      },
    });
  };

  const removeRabbitHole = (idx: number) => {
    const newList = [...config.playground.rabbitHoles];
    newList.splice(idx, 1);
    setConfig({
      ...config,
      playground: { ...config.playground, rabbitHoles: newList },
    });
  };

  const updateRabbitHoleItem = (idx: number, key: keyof RabbitHoleItem, val: any) => {
    const newList = [...config.playground.rabbitHoles];
    newList[idx] = { ...newList[idx], [key]: val };
    setConfig({
      ...config,
      playground: { ...config.playground, rabbitHoles: newList },
    });
  };

  return (
    <div className="bg-[#FFFDF9] border border-black/10 rounded-lg shadow-sm p-6 md:p-8 relative">
      
      {/* Save Action Status Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/[0.08] pb-6 mb-8">
        {/* Navigation tabs inside Settings */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "heroAbout", label: "Hero & About" },
            { id: "experience", label: "Experiences" },
            { id: "skills", label: "Toolbox Skills" },
            { id: "sideQuest", label: "Lorely & Sandbox" },
            { id: "socials", label: "Socials & Direct Lines" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md border transition-all cursor-pointer ${
                subTab === tab.id
                  ? "bg-accent-blue/15 border-accent-blue text-text-nearblack"
                  : "bg-white border-black/5 hover:bg-black/5 text-text-nearblack/60"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Global Save Button */}
        <div className="flex items-center gap-3 shrink-0">
          {error && <span className="text-xs font-bold text-red-500">⚠ {error}</span>}
          {success && <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">✓ Saved successfully!</span>}
          
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 bg-accent-pink text-white hover:bg-pink-600 font-semibold rounded-lg shadow-xs hover:shadow transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer disabled:opacity-55"
          >
            {saving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Settings
          </button>
        </div>
      </div>

      {/* TABS CONTAINER */}
      <div>
        
        {/* TAB 1: HERO & ABOUT */}
        {subTab === "heroAbout" && (
          <div className="space-y-8 font-sans">
            
            {/* HERO SECTION CONFIG */}
            <div>
              <h3 className="font-serif text-lg font-bold border-b border-black/5 pb-2 mb-4 text-text-nearblack">
                Hero Section
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Top Ribbon Status:
                  </label>
                  <input
                    type="text"
                    value={config.hero.tag}
                    onChange={(e) => updateHero("tag", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-4 gap-3">
                  <div className="flex flex-col col-span-1">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      First Name:
                    </label>
                    <input
                      type="text"
                      value={config.hero.name}
                      onChange={(e) => updateHero("name", e.target.value)}
                      className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                    />
                  </div>
                  <div className="flex flex-col col-span-1">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Highlight 1:
                    </label>
                    <input
                      type="text"
                      value={config.hero.highlight1}
                      onChange={(e) => updateHero("highlight1", e.target.value)}
                      className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                    />
                  </div>
                  <div className="flex flex-col col-span-1">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Highlight 2:
                    </label>
                    <input
                      type="text"
                      value={config.hero.highlight2}
                      onChange={(e) => updateHero("highlight2", e.target.value)}
                      className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                    />
                  </div>
                  <div className="flex flex-col col-span-1">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Highlight 3:
                    </label>
                    <input
                      type="text"
                      value={config.hero.highlight3}
                      onChange={(e) => updateHero("highlight3", e.target.value)}
                      className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Short Bio (Subtitle Description):
                  </label>
                  <textarea
                    value={config.hero.subtitle}
                    onChange={(e) => updateHero("subtitle", e.target.value)}
                    rows={2}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* ABOUT SECTION CONFIG */}
            <div>
              <h3 className="font-serif text-lg font-bold border-b border-black/5 pb-2 mb-4 mt-4 text-text-nearblack">
                About Section &amp; Polaroid Story
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Polaroid Photo Title:
                  </label>
                  <input
                    type="text"
                    value={config.about.polaroidTitle}
                    onChange={(e) => updateAbout("polaroidTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Polaroid Caption Subtitle:
                  </label>
                  <input
                    type="text"
                    value={config.about.polaroidSubtitle}
                    onChange={(e) => updateAbout("polaroidSubtitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2 border border-dashed border-black/10 rounded-lg p-4 bg-white/50">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-2">
                    Profile Photo:
                  </label>
                  <div className="flex items-center gap-6">
                    {/* Preview box */}
                    <div className="w-20 h-20 border border-black/10 rounded bg-[#FAF8F4] overflow-hidden flex items-center justify-center shadow-inner shrink-0">
                      <img
                        src={config.about.profilePictureUrl || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%231e1e1e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='50' cy='40' r='18'/%3E%3Cpath d='M20 80c0-12 10-20 30-20s30 8 30 20'/%3E%3C/svg%3E"}
                        alt="Profile Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none' stroke='%231e1e1e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='50' cy='40' r='18'/%3E%3Cpath d='M20 80c0-12 10-20 30-20s30 8 30 20'/%3E%3C/svg%3E";
                        }}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <input
                        type="file"
                        accept="image/*"
                        id="profile-upload"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            if (file.size > 1.5 * 1024 * 1024) {
                              alert("Please select an image smaller than 1.5MB to optimize database performance.");
                              return;
                            }
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const base64String = event.target?.result as string;
                              updateAbout("profilePictureUrl", base64String);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <label
                        htmlFor="profile-upload"
                        className="px-4 py-2 border border-black/15 hover:border-black/30 rounded bg-white hover:bg-black/5 text-text-nearblack text-xs font-bold uppercase tracking-wider cursor-pointer inline-flex items-center gap-1.5 transition-all shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Choose Photo File
                      </label>
                      <p className="text-[10px] text-text-nearblack/45 font-sans block">
                        Accepts JPG, PNG, WebP up to 1.5MB. Auto-encoded to secure database payload.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Quick Facts Sticky Note (one fact per line):
                  </label>
                  <textarea
                    value={config.about.quickFacts.join("\n")}
                    onChange={(e) => updateAbout("quickFacts", e.target.value.split("\n").filter(Boolean))}
                    rows={4}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Story Segment Title:
                  </label>
                  <input
                    type="text"
                    value={config.about.storyTitle}
                    onChange={(e) => updateAbout("storyTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Story Paragraphs (double return / blank lines will separate paragraphs):
                  </label>
                  <textarea
                    value={config.about.storyParagraphs.join("\n\n")}
                    onChange={(e) => updateAbout("storyParagraphs", e.target.value.split("\n\n").map(s => s.trim()).filter(Boolean))}
                    rows={6}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                {/* About sticky notes */}
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Left Sticky note Title:
                  </label>
                  <input
                    type="text"
                    value={config.about.whyAiTitle}
                    onChange={(e) => updateAbout("whyAiTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>
                
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Right Sticky note Title:
                  </label>
                  <input
                    type="text"
                    value={config.about.myMissionTitle}
                    onChange={(e) => updateAbout("myMissionTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Left Sticky note Paragraph:
                  </label>
                  <textarea
                    value={config.about.whyAiText}
                    onChange={(e) => updateAbout("whyAiText", e.target.value)}
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Right Sticky note Paragraph:
                  </label>
                  <textarea
                    value={config.about.myMissionText}
                    onChange={(e) => updateAbout("myMissionText", e.target.value)}
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                  />
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: EXPERIENCE TIMELINE */}
        {subTab === "experience" && (
          <div className="space-y-6 font-sans">
            
            <div className="flex justify-between items-center border-b border-black/5 pb-2 mb-4">
              <h3 className="font-serif text-lg font-bold text-text-nearblack">
                Internship Journal Entries
              </h3>
              
              <button
                onClick={addExperience}
                className="px-3 py-1.5 bg-accent-green/20 border border-accent-green/30 text-emerald-800 rounded font-semibold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Entry
              </button>
            </div>

            <div className="space-y-6">
              {config.experiences.map((exp, idx) => (
                <div key={exp.id} className="relative p-6 border border-black/10 rounded-lg bg-white shadow-xs">
                  {/* Pinned tape header visually */}
                  <WashiTape color="bg-accent-pink/20" className="top-[-8px] left-10 w-24 h-5" angle={-1} />

                  <div className="flex items-center justify-between gap-4 mb-4 pb-2 border-b border-black/[0.04]">
                    <span className="font-mono text-xs text-text-nearblack/45 font-bold">Entry #{idx + 1}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => moveExperience(idx, "up")}
                        disabled={idx === 0}
                        className="p-1 border border-black/5 rounded hover:bg-black/5 text-text-nearblack/60 cursor-pointer disabled:opacity-40"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => moveExperience(idx, "down")}
                        disabled={idx === config.experiences.length - 1}
                        className="p-1 border border-black/5 rounded hover:bg-black/5 text-text-nearblack/60 cursor-pointer disabled:opacity-40"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeExperience(idx)}
                        className="p-1 border border-red-200 rounded hover:bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Role Title:
                      </label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => updateExperienceItem(idx, "role", e.target.value)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>
                    
                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Company Name:
                      </label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateExperienceItem(idx, "company", e.target.value)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Duration Dates:
                      </label>
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) => updateExperienceItem(idx, "duration", e.target.value)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Location / Job Type:
                      </label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => updateExperienceItem(idx, "location", e.target.value)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>

                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Sticky Note Pastel Color:
                      </label>
                      <select
                        value={exp.color}
                        onChange={(e) => updateExperienceItem(idx, "color", e.target.value)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs bg-transparent cursor-pointer"
                      >
                        <option value="pink">Pink</option>
                        <option value="green">Green</option>
                        <option value="blue">Blue</option>
                        <option value="cream">Cream</option>
                        <option value="lavender">Lavender</option>
                        <option value="yellow">Yellow</option>
                      </select>
                    </div>

                    <div className="flex flex-col">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Card Angle Rotation (deg):
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        value={exp.rotation}
                        onChange={(e) => updateExperienceItem(idx, "rotation", parseFloat(e.target.value) || 0)}
                        className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>

                    <div className="flex flex-col md:col-span-2">
                      <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                        Timeline Bullet Points (one point per line):
                      </label>
                      <textarea
                        value={exp.points.join("\n")}
                        onChange={(e) => updateExperienceItem(idx, "points", e.target.value.split("\n").filter(Boolean))}
                        rows={3}
                        className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: TOOLBOX SKILLS */}
        {subTab === "skills" && (
          <div className="space-y-6 font-sans">
            
            <div className="flex justify-between items-center border-b border-black/5 pb-2 mb-4">
              <h3 className="font-serif text-lg font-bold text-text-nearblack">
                Technical Skills Toolbox
              </h3>
              
              <button
                onClick={addSkillCategory}
                className="px-3 py-1.5 bg-accent-green/20 border border-accent-green/30 text-emerald-800 rounded font-semibold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {config.skills.map((cat, idx) => (
                <div key={idx} className="relative p-6 border border-black/10 rounded-lg bg-white shadow-xs space-y-4">
                  
                  <div className="flex items-center justify-between border-b border-black/[0.04] pb-2">
                    <span className="font-mono text-xs text-text-nearblack/45 font-bold">Category #{idx + 1}</span>
                    <button
                      onClick={() => removeSkillCategory(idx)}
                      className="p-1 border border-red-200 rounded hover:bg-red-50 text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-col">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Category Title:
                    </label>
                    <input
                      type="text"
                      value={cat.title}
                      onChange={(e) => updateSkillCategoryItem(idx, "title", e.target.value)}
                      className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Skills (comma separated):
                    </label>
                    <input
                      type="text"
                      value={cat.skills.join(", ")}
                      onChange={(e) => updateSkillCategoryItem(idx, "skills", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                      className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                      Highlight Tag Color:
                    </label>
                    <select
                      value={cat.color}
                      onChange={(e) => updateSkillCategoryItem(idx, "color", e.target.value)}
                      className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs bg-transparent cursor-pointer"
                    >
                      <option value="pink">Pink</option>
                      <option value="green">Green</option>
                      <option value="blue">Blue</option>
                      <option value="cream">Cream</option>
                      <option value="lavender">Lavender</option>
                      <option value="yellow">Yellow</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: LORELY & SANDBOX */}
        {subTab === "sideQuest" && (
          <div className="space-y-8 font-sans">
            
            {/* LORELY SPEC */}
            <div>
              <h3 className="font-serif text-lg font-bold border-b border-black/5 pb-2 mb-4 text-text-nearblack">
                Currently Building (Lorely Side Quest)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Tag Label (e.g. Core Startup Side Quest):
                  </label>
                  <input
                    type="text"
                    value={config.currentlyBuilding.tag}
                    onChange={(e) => updateCurrentlyBuilding("tag", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Project Title:
                  </label>
                  <input
                    type="text"
                    value={config.currentlyBuilding.title}
                    onChange={(e) => updateCurrentlyBuilding("title", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Detailed Description:
                  </label>
                  <textarea
                    value={config.currentlyBuilding.description}
                    onChange={(e) => updateCurrentlyBuilding("description", e.target.value)}
                    rows={4}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Tech Stack (comma separated):
                  </label>
                  <input
                    type="text"
                    value={config.currentlyBuilding.tech.join(", ")}
                    onChange={(e) => updateCurrentlyBuilding("tech", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Active build status tag:
                  </label>
                  <input
                    type="text"
                    value={config.currentlyBuilding.status}
                    onChange={(e) => updateCurrentlyBuilding("status", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* PLAYGROUND SANDBOX */}
            <div>
              <h3 className="font-serif text-lg font-bold border-b border-black/5 pb-2 mb-4 mt-6 text-text-nearblack">
                Playground Sandbox (Bookshelf &amp; AI Lab)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Bookshelf polaroid */}
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Bookshelf Title:
                  </label>
                  <input
                    type="text"
                    value={config.playground.bookshelfTitle}
                    onChange={(e) => updatePlayground("bookshelfTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Bookshelf Subtitle:
                  </label>
                  <input
                    type="text"
                    value={config.playground.bookshelfSubtitle}
                    onChange={(e) => updatePlayground("bookshelfSubtitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    Books list on the desk (one book per line):
                  </label>
                  <textarea
                    value={config.playground.bookshelfDeskList.join("\n")}
                    onChange={(e) => updatePlayground("bookshelfDeskList", e.target.value.split("\n").filter(Boolean))}
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                  />
                </div>

                {/* AI Lab polaroid */}
                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    AI Lab Title:
                  </label>
                  <input
                    type="text"
                    value={config.playground.aiLabTitle}
                    onChange={(e) => updatePlayground("aiLabTitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    AI Lab Subtitle:
                  </label>
                  <input
                    type="text"
                    value={config.playground.aiLabSubtitle}
                    onChange={(e) => updatePlayground("aiLabSubtitle", e.target.value)}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                    AI Model sandbox text:
                  </label>
                  <textarea
                    value={config.playground.aiLabSandboxText}
                    onChange={(e) => updatePlayground("aiLabSandboxText", e.target.value)}
                    rows={3}
                    className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                  />
                </div>
              </div>
            </div>

            {/* RABBIT HOLES LIST */}
            <div>
              <div className="flex justify-between items-center border-b border-black/5 pb-2 mb-4">
                <h4 className="font-serif text-lg font-bold text-text-nearblack">
                  Playground Rabbit Holes list
                </h4>
                
                <button
                  onClick={addRabbitHole}
                  className="px-3 py-1.5 bg-accent-green/20 border border-accent-green/30 text-emerald-800 rounded font-semibold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Hole
                </button>
              </div>

              <div className="space-y-4">
                {config.playground.rabbitHoles.map((hole, idx) => (
                  <div key={hole.id} className="p-4 border border-black/10 bg-white rounded-lg relative space-y-4">
                    
                    <div className="flex items-center justify-between border-b border-black/[0.04] pb-2">
                      <span className="font-mono text-xs text-text-nearblack/45 font-bold">Hole #{idx + 1}</span>
                      <button
                        onClick={() => removeRabbitHole(idx)}
                        className="p-1 border border-red-200 rounded hover:bg-red-50 text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex flex-col">
                        <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-0.5">
                          Index (e.g. 01):
                        </label>
                        <input
                          type="text"
                          value={hole.num}
                          onChange={(e) => updateRabbitHoleItem(idx, "num", e.target.value)}
                          className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                        />
                      </div>
                      
                      <div className="flex flex-col">
                        <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-0.5">
                          Tag Title:
                        </label>
                        <input
                          type="text"
                          value={hole.tag}
                          onChange={(e) => updateRabbitHoleItem(idx, "tag", e.target.value)}
                          className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                        />
                      </div>

                      <div className="flex flex-col">
                        <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-0.5">
                          Theme color:
                        </label>
                        <select
                          value={hole.colorClass}
                          onChange={(e) => updateRabbitHoleItem(idx, "colorClass", e.target.value)}
                          className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs bg-transparent cursor-pointer"
                        >
                          <option value="text-accent-pink">Soft Pink</option>
                          <option value="text-accent-blue">Soft Blue</option>
                          <option value="text-accent-green">Soft Green</option>
                          <option value="text-accent-yellow">Soft Yellow</option>
                          <option value="text-accent-lavender">Soft Lavender</option>
                          <option value="text-accent-cream">Soft Cream</option>
                        </select>
                      </div>

                      <div className="flex flex-col md:col-span-3">
                        <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-0.5">
                          Description:
                        </label>
                        <textarea
                          value={hole.description}
                          onChange={(e) => updateRabbitHoleItem(idx, "description", e.target.value)}
                          rows={2}
                          className="w-full border border-black/10 rounded p-1.5 focus:border-accent-pink outline-none text-xs"
                        />
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 5: SOCIALS & DIRECT LINES */}
        {subTab === "socials" && (
          <div className="space-y-6 font-sans">
            
            <h3 className="font-serif text-lg font-bold border-b border-black/5 pb-2 mb-4 text-text-nearblack">
              Direct Lines &amp; Social Links
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                  Contact Email Address:
                </label>
                <input
                  type="email"
                  value={config.contact.email}
                  onChange={(e) => updateContact("email", e.target.value)}
                  className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                  LinkedIn Profile Link:
                </label>
                <input
                  type="url"
                  value={config.contact.linkedin}
                  onChange={(e) => updateContact("linkedin", e.target.value)}
                  className="w-full border border-black/10 rounded p-2 focus:border-accent-blue outline-none text-sm"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                  GitHub Profile Link:
                </label>
                <input
                  type="url"
                  value={config.contact.github}
                  onChange={(e) => updateContact("github", e.target.value)}
                  className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                  Medium Blog Link:
                </label>
                <input
                  type="url"
                  value={config.contact.medium}
                  onChange={(e) => updateContact("medium", e.target.value)}
                  className="w-full border border-black/10 rounded p-2 focus:border-accent-green outline-none text-sm"
                />
              </div>

              <div className="flex flex-col">
                <label className="font-handwriting text-lg text-text-nearblack/50 font-bold block mb-1">
                  WhatsApp contact number (digits with country code, no symbols):
                </label>
                <input
                  type="text"
                  value={config.contact.whatsappNumber}
                  onChange={(e) => updateContact("whatsappNumber", e.target.value)}
                  placeholder="e.g. 917350966186"
                  className="w-full border border-black/10 rounded p-2 focus:border-accent-pink outline-none text-sm"
                />
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
