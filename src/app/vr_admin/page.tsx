"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Save,
  Lock,
  Phone,
  Mail,
  Plus,
  Trash2,
  CheckCircle2,
  RefreshCw,
  LogOut,
  Users,
  Briefcase,
  FileText,
  AlertCircle,
  Eye,
  Sparkles,
  Layout,
  Layers
} from "lucide-react";
import { CMSData, DEFAULT_HERO, DEFAULT_FOOTER, DEFAULT_SOCIALS } from "@/lib/cmsTypes";

export default function AdminPanelPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "company" | "hero" | "services" | "whyUs" | "process" | "footer" | "leads"
  >("company");
  const [cms, setCms] = useState<CMSData | null>(null);
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<string>("");

  // Check session storage on mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem("vr_admin_auth");
    if (savedToken) {
      setIsAuthenticated(true);
      fetchCMSData();
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "vr@admin2026" || passwordInput === "admin") {
      setIsAuthenticated(true);
      sessionStorage.setItem("vr_admin_auth", passwordInput);
      setAuthError("");
      fetchCMSData();
    } else {
      setAuthError("Invalid Administrator Passphrase. Please check and try again.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("vr_admin_auth");
    setPasswordInput("");
  };

  const fetchCMSData = async () => {
    setLoading(true);
    try {
      const [cmsRes, leadsRes] = await Promise.all([
        fetch("/api/cms", { cache: "no-store" }),
        fetch("/api/lead", { cache: "no-store" }),
      ]);
      const cmsJson = await cmsRes.json();
      const leadsJson = await leadsRes.json();

      if (cmsJson.success && cmsJson.data) {
        const loadedData = cmsJson.data;
        if (!loadedData.company.hero) loadedData.company.hero = DEFAULT_HERO;
        if (!loadedData.company.footer) loadedData.company.footer = DEFAULT_FOOTER;
        if (!loadedData.company.socials) loadedData.company.socials = DEFAULT_SOCIALS;

        if (leadsJson.success && Array.isArray(leadsJson.enquiries)) {
          loadedData.leads = leadsJson.enquiries.map((l: any) => ({
            id: l.id,
            name: l.name,
            phone: l.phone,
            email: l.email || "Not provided",
            service: l.service || "General Compliance",
            message: l.message || "",
            createdAt: l.created_at || new Date().toISOString(),
          }));
        }
        setCms(loadedData);
      }
    } catch (e) {
      console.error("Failed to load CMS data:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!cms) return;
    setLoading(true);
    setSaveStatus("Saving changes...");
    try {
      const token = sessionStorage.getItem("vr_admin_auth") || "vr@admin2026";
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: token, data: cms }),
      });
      const json = await res.json();
      if (json.success) {
        setSaveStatus("✓ All changes successfully saved and applied to live site!");
        setTimeout(() => setSaveStatus(""), 4000);
      } else {
        setSaveStatus(`Error: ${json.error || "Failed to save"}`);
      }
    } catch (e) {
      setSaveStatus("Server communication error occurred while saving.");
    } finally {
      setLoading(false);
    }
  };

  // Login view
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#04122B] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-[#061D43] border border-slate-700/80 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6 text-center text-white">
          <div className="relative w-20 h-20 mx-auto rounded-full overflow-hidden border-2 border-amber-400 bg-slate-900 shadow-lg">
            <Image
              src="/assets/logo.jpg"
              alt="VR Associates Logo"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-wide text-white">
              VR ASSOCIATES
            </h1>
            <p className="text-xs text-amber-400 uppercase tracking-widest mt-1 font-semibold">
              Management Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 pt-2 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-300 uppercase mb-2">
                Administrator Passphrase
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter administrator password"
                  className="w-full px-4 py-3 pl-11 rounded-xl bg-slate-900/90 border border-slate-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-amber-400"
                />
                <Lock className="w-5 h-5 text-slate-500 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-slate-950" />
              <span>Unlock Admin Workspace</span>
            </button>
          </form>

          <p className="text-[11px] text-slate-500">
            Protected endpoint for authorized VR ASSOCIATES compliance officers.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-800 flex flex-col">
      {/* Top Header */}
      <header className="bg-[#061D43] text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-amber-400 bg-slate-900 shrink-0">
              <Image src="/assets/logo.jpg" alt="Logo" fill className="object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-base tracking-wide text-white">
                  VR ASSOCIATES
                </span>
                <span className="text-[10px] bg-amber-400/20 text-amber-400 border border-amber-400/40 px-2 py-0.5 rounded-full font-bold">
                  ADMIN v2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Content Management &amp; Customer CRM</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span>Preview Live Site</span>
            </Link>

            <button
              onClick={handleSave}
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black flex items-center gap-1.5 transition-all shadow-md disabled:opacity-50"
            >
              <Save className="w-4 h-4 text-slate-950" />
              <span>{loading ? "Publishing..." : "Save All Changes"}</span>
            </button>

            <button
              onClick={handleLogout}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-400 transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Save Status Banner */}
      {saveStatus && (
        <div className="bg-emerald-600 text-white text-xs font-bold py-2.5 px-4 text-center shadow-inner transition-all flex items-center justify-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{saveStatus}</span>
        </div>
      )}

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-8 flex-grow">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-300 pb-4 mb-8">
          <button
            onClick={() => setActiveTab("company")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "company"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <Briefcase className="w-4 h-4 text-amber-400" />
            <span>Company Profile</span>
          </button>

          <button
            onClick={() => setActiveTab("hero")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "hero"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Hero Section</span>
          </button>

          <button
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "services"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Services ({cms?.services?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("whyUs")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "whyUs"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Why Choose Us ({cms?.whyChooseUs?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("process")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "process"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <RefreshCw className="w-4 h-4 text-amber-400" />
            <span>Work Process ({cms?.workProcess?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("footer")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === "footer"
                ? "bg-[#061D43] text-white shadow-md"
                : "bg-white text-slate-700 hover:bg-slate-200 border border-slate-200"
            }`}
          >
            <Layout className="w-4 h-4 text-amber-400" />
            <span>Footer Section</span>
          </button>

          <button
            onClick={() => setActiveTab("leads")}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ml-auto ${
              activeTab === "leads"
                ? "bg-emerald-700 text-white shadow-md"
                : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200"
            }`}
          >
            <Users className="w-4 h-4 text-emerald-500" />
            <span>Customer Inquiries ({cms?.leads?.length || 0})</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* Tab 1: Company Profile & Contacts */}
        {/* ======================================================== */}
        {activeTab === "company" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-black text-[#061D43] border-b pb-3">Company Identity &amp; Contact Numbers</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Name</label>
                <input
                  type="text"
                  value={cms.company.name}
                  onChange={(e) => setCms({ ...cms, company: { ...cms.company, name: e.target.value } })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Business Category / Tagline</label>
                <input
                  type="text"
                  value={cms.company.category}
                  onChange={(e) => setCms({ ...cms, company: { ...cms.company, category: e.target.value } })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">About Section Headline</label>
                <input
                  type="text"
                  value={cms.company.headline}
                  onChange={(e) => setCms({ ...cms, company: { ...cms.company, headline: e.target.value } })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Company Motto / Tagline</label>
                <input
                  type="text"
                  value={cms.company.tagline}
                  onChange={(e) => setCms({ ...cms, company: { ...cms.company, tagline: e.target.value } })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Official Email Address</label>
                <input
                  type="email"
                  value={cms.company.email}
                  onChange={(e) => setCms({ ...cms, company: { ...cms.company, email: e.target.value } })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone 1 (Display &amp; Call)</label>
                <input
                  type="text"
                  value={cms.company.phones[0].display}
                  onChange={(e) => {
                    const updatedPhones = [...cms.company.phones];
                    updatedPhones[0].display = e.target.value;
                    updatedPhones[0].raw = e.target.value.replace(/[^0-9]/g, "");
                    setCms({ ...cms, company: { ...cms.company, phones: updatedPhones } });
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Phone 2 (Secondary Call / Inquiries)</label>
                <input
                  type="text"
                  value={cms.company.phones[1].display}
                  onChange={(e) => {
                    const updatedPhones = [...cms.company.phones];
                    updatedPhones[1].display = e.target.value;
                    updatedPhones[1].raw = e.target.value.replace(/[^0-9]/g, "");
                    setCms({ ...cms, company: { ...cms.company, phones: updatedPhones } });
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">WhatsApp Chat Number (Digits with Country Code)</label>
                <input
                  type="text"
                  value={cms.company.phones[0].whatsapp}
                  onChange={(e) => {
                    const updatedPhones = [...cms.company.phones];
                    updatedPhones[0].whatsapp = e.target.value.replace(/[^0-9]/g, "");
                    setCms({ ...cms, company: { ...cms.company, phones: updatedPhones } });
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Instagram Profile Link</label>
                <input
                  type="url"
                  value={cms.company.socials?.instagram || ""}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      company: {
                        ...cms.company,
                        socials: {
                          ...(cms.company.socials || DEFAULT_SOCIALS),
                          instagram: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="https://www.instagram.com/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-pink-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Facebook Page Link</label>
                <input
                  type="url"
                  value={cms.company.socials?.facebook || ""}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      company: {
                        ...cms.company,
                        socials: {
                          ...(cms.company.socials || DEFAULT_SOCIALS),
                          facebook: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="https://www.facebook.com/..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-blue-600 font-medium"
                />
              </div>
            </div>

            <div className="pt-4">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Legal Compliance Disclaimer</label>
              <textarea
                rows={3}
                value={cms.company.disclaimer}
                onChange={(e) => setCms({ ...cms, company: { ...cms.company, disclaimer: e.target.value } })}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-600"
              />
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 2: Hero Section Customizer */}
        {/* ======================================================== */}
        {activeTab === "hero" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="border-b pb-3">
              <h2 className="text-xl font-black text-[#061D43]">Hero Section Content &amp; Headlines</h2>
              <p className="text-xs text-slate-500">Edit the top header banner, badges, main headline, description, and call-to-actions</p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Top Badge Text</label>
                <input
                  type="text"
                  value={cms.company.hero?.badge || ""}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      company: {
                        ...cms.company,
                        hero: {
                          ...(cms.company.hero || DEFAULT_HERO),
                          badge: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="e.g. Your Trusted Compliance Partner for Businesses"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Main Headline (Part 1 - White)</label>
                  <input
                    type="text"
                    value={cms.company.hero?.titlePart1 || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          hero: {
                            ...(cms.company.hero || DEFAULT_HERO),
                            titlePart1: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="e.g. Compliance Made Simple."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-[#061D43]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Main Headline (Highlight - Amber Yellow)</label>
                  <input
                    type="text"
                    value={cms.company.hero?.titleHighlight || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          hero: {
                            ...(cms.company.hero || DEFAULT_HERO),
                            titleHighlight: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="e.g. Business Made Stronger."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hero Subtitle / Supporting Paragraph</label>
                <textarea
                  rows={3}
                  value={cms.company.hero?.subtitle || ""}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      company: {
                        ...cms.company,
                        hero: {
                          ...(cms.company.hero || DEFAULT_HERO),
                          subtitle: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="Supporting descriptive paragraph under the main headline"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Checklist Bullet Points</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <input
                      key={i}
                      type="text"
                      value={cms.company.hero?.points?.[i] || ""}
                      onChange={(e) => {
                        const pts = [...(cms.company.hero?.points || DEFAULT_HERO.points)];
                        pts[i] = e.target.value;
                        setCms({
                          ...cms,
                          company: {
                            ...cms.company,
                            hero: {
                              ...(cms.company.hero || DEFAULT_HERO),
                              points: pts,
                            },
                          },
                        });
                      }}
                      className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium"
                      placeholder={`Bullet point ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Primary Button Text (Consultation)</label>
                  <input
                    type="text"
                    value={cms.company.hero?.ctaPrimaryText || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          hero: {
                            ...(cms.company.hero || DEFAULT_HERO),
                            ctaPrimaryText: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Secondary Button Text (Services)</label>
                  <input
                    type="text"
                    value={cms.company.hero?.ctaSecondaryText || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          hero: {
                            ...(cms.company.hero || DEFAULT_HERO),
                            ctaSecondaryText: e.target.value,
                          },
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 3: Manage Services (Add, Edit, Delete) */}
        {/* ======================================================== */}
        {activeTab === "services" && cms && (
          <div className="space-y-6">
            <div className="flex flex-wrap justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 gap-4">
              <div>
                <h2 className="text-xl font-black text-[#061D43]">Website Services ({cms.services.length})</h2>
                <p className="text-xs text-slate-500">Add, edit, or remove services displayed on the website</p>
              </div>
              <button
                onClick={() => {
                  const newId = `service-${Date.now()}`;
                  const newService = {
                    id: newId,
                    title: "New Compliance Service",
                    category: "Consultancy",
                    shortDesc: "Complete statutory documentation and advisory support for your enterprise.",
                    points: ["Registration & KYC Verification", "Monthly Return & Challan Filing", "Statutory Compliance Audit"],
                    icon: "ShieldCheck",
                  };
                  setCms({ ...cms, services: [...cms.services, newService] });
                }}
                className="px-4 py-2.5 bg-[#061D43] hover:bg-[#0D3970] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4 text-amber-400" /> Add New Service
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cms.services.map((service, index) => (
                <div key={service.id || index} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 relative">
                  <div className="flex justify-between items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 font-black text-xs flex items-center justify-center shrink-0">
                      0{index + 1}
                    </span>
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${service.title}"?`)) {
                          const updated = cms.services.filter((_, i) => i !== index);
                          setCms({ ...cms, services: updated });
                        }
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 transition"
                      title="Delete Service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Service Title</label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => {
                        const updated = [...cms.services];
                        updated[index].title = e.target.value;
                        setCms({ ...cms, services: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-[#061D43]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Category</label>
                    <input
                      type="text"
                      value={service.category}
                      onChange={(e) => {
                        const updated = [...cms.services];
                        updated[index].category = e.target.value;
                        setCms({ ...cms, services: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Short Description</label>
                    <textarea
                      rows={2}
                      value={service.shortDesc}
                      onChange={(e) => {
                        const updated = [...cms.services];
                        updated[index].shortDesc = e.target.value;
                        setCms({ ...cms, services: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Key Deliverables (one point per line)</label>
                    <textarea
                      rows={3}
                      value={service.points.join("\n")}
                      onChange={(e) => {
                        const updated = [...cms.services];
                        updated[index].points = e.target.value.split("\n").filter((p) => p.trim().length > 0);
                        setCms({ ...cms, services: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 4: Why Choose Us Carousel (Add, Edit, Delete) */}
        {/* ======================================================== */}
        {activeTab === "whyUs" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-4">
              <div>
                <h2 className="text-xl font-black text-[#061D43]">Why Choose Us Carousel Cards ({cms.whyChooseUs.length})</h2>
                <p className="text-xs text-slate-500">Edit, add or remove rotating value proposition cards</p>
              </div>
              <button
                onClick={() => {
                  const newItem = {
                    title: "Proactive Compliance Monitoring",
                    desc: "Continuous surveillance and automated reminder schedules protect your enterprise from compliance lapses.",
                  };
                  setCms({ ...cms, whyChooseUs: [...cms.whyChooseUs, newItem] });
                }}
                className="px-4 py-2 bg-[#061D43] hover:bg-[#0D3970] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4 text-amber-400" /> Add New Card
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cms.whyChooseUs.map((item, index) => (
                <div key={index} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                  <div className="flex justify-between items-center">
                    <span className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center">
                      0{index + 1}
                    </span>
                    <button
                      onClick={() => {
                        if (confirm(`Delete card "${item.title}"?`)) {
                          const updated = cms.whyChooseUs.filter((_, i) => i !== index);
                          setCms({ ...cms, whyChooseUs: updated });
                        }
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Delete card"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Headline</label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updated = [...cms.whyChooseUs];
                        updated[index].title = e.target.value;
                        setCms({ ...cms, whyChooseUs: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold text-[#061D43]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={item.desc}
                      onChange={(e) => {
                        const updated = [...cms.whyChooseUs];
                        updated[index].desc = e.target.value;
                        setCms({ ...cms, whyChooseUs: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 5: Work Process Steps (Add, Edit, Delete) */}
        {/* ======================================================== */}
        {activeTab === "process" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap justify-between items-center border-b pb-4 gap-4">
              <div>
                <h2 className="text-xl font-black text-[#061D43]">Our Work Process Steps ({cms.workProcess.length})</h2>
                <p className="text-xs text-slate-500">Edit, add or remove sequential implementation stages</p>
              </div>
              <button
                onClick={() => {
                  const nextNum = cms.workProcess.length + 1;
                  const stepStr = nextNum < 10 ? `0${nextNum}` : `${nextNum}`;
                  const newStep = {
                    step: stepStr,
                    title: "Regulatory Audit & Review",
                    desc: "Periodic health audits and documentation verification to ensure sustained adherence.",
                  };
                  setCms({ ...cms, workProcess: [...cms.workProcess, newStep] });
                }}
                className="px-4 py-2 bg-[#061D43] hover:bg-[#0D3970] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4 text-amber-400" /> Add Next Stage
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {cms.workProcess.map((proc, index) => (
                <div key={index} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-black text-[#061D43] font-mono">{proc.step}</span>
                    <button
                      onClick={() => {
                        if (confirm(`Delete stage "${proc.title}"?`)) {
                          const updated = cms.workProcess.filter((_, i) => i !== index);
                          setCms({ ...cms, workProcess: updated });
                        }
                      }}
                      className="text-slate-400 hover:text-rose-600 p-1"
                      title="Delete step"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Stage Number</label>
                    <input
                      type="text"
                      value={proc.step}
                      onChange={(e) => {
                        const updated = [...cms.workProcess];
                        updated[index].step = e.target.value;
                        setCms({ ...cms, workProcess: updated });
                      }}
                      className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-mono font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Stage Title</label>
                    <input
                      type="text"
                      value={proc.title}
                      onChange={(e) => {
                        const updated = [...cms.workProcess];
                        updated[index].title = e.target.value;
                        setCms({ ...cms, workProcess: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-[#061D43]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Description</label>
                    <textarea
                      rows={4}
                      value={proc.desc}
                      onChange={(e) => {
                        const updated = [...cms.workProcess];
                        updated[index].desc = e.target.value;
                        setCms({ ...cms, workProcess: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 6: Footer Customizer */}
        {/* ======================================================== */}
        {activeTab === "footer" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="border-b pb-3">
              <h2 className="text-xl font-black text-[#061D43]">Footer Section Content</h2>
              <p className="text-xs text-slate-500">Edit branding tagline, status badge, copyright line, quick links, and services poster</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Footer Brand Tagline / Summary</label>
                <textarea
                  rows={2}
                  value={cms.company.footer?.tagline || ""}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      company: {
                        ...cms.company,
                        footer: {
                          ...(cms.company.footer || DEFAULT_FOOTER),
                          tagline: e.target.value,
                        },
                      },
                    })
                  }
                  placeholder="Your trusted partner for end-to-end statutory business compliance..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Status Badge Text</label>
                  <input
                    type="text"
                    value={cms.company.footer?.badgeText || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          footer: {
                            ...(cms.company.footer || DEFAULT_FOOTER),
                            badgeText: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="e.g. Accepting New Inquiries"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Copyright Line</label>
                  <input
                    type="text"
                    value={cms.company.footer?.copyrightText || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          footer: {
                            ...(cms.company.footer || DEFAULT_FOOTER),
                            copyrightText: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="e.g. All rights reserved. Dedicated to corporate legal adherence & statutory precision."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              {/* Quick Links Manager */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase text-slate-800">Footer Quick Links</h4>
                    <p className="text-[11px] text-slate-500">Edit or re-order links shown in the Quick Links column</p>
                  </div>
                  <button
                    onClick={() => {
                      const curLinks = cms.company.footer?.quickLinks || DEFAULT_FOOTER.quickLinks || [];
                      const updated = [...curLinks, { label: "New Link", href: "#" }];
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          footer: {
                            ...(cms.company.footer || DEFAULT_FOOTER),
                            quickLinks: updated,
                          },
                        },
                      });
                    }}
                    className="px-3 py-1.5 bg-[#061D43] text-white text-xs font-bold rounded-lg flex items-center gap-1 shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-400" /> Add Link
                  </button>
                </div>

                <div className="space-y-2.5">
                  {(cms.company.footer?.quickLinks || DEFAULT_FOOTER.quickLinks || []).map((link, lIdx) => (
                    <div key={lIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) => {
                          const curLinks = [...(cms.company.footer?.quickLinks || DEFAULT_FOOTER.quickLinks || [])];
                          curLinks[lIdx].label = e.target.value;
                          setCms({
                            ...cms,
                            company: {
                              ...cms.company,
                              footer: {
                                ...(cms.company.footer || DEFAULT_FOOTER),
                                quickLinks: curLinks,
                              },
                            },
                          });
                        }}
                        placeholder="Link Label"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium"
                      />
                      <input
                        type="text"
                        value={link.href}
                        onChange={(e) => {
                          const curLinks = [...(cms.company.footer?.quickLinks || DEFAULT_FOOTER.quickLinks || [])];
                          curLinks[lIdx].href = e.target.value;
                          setCms({
                            ...cms,
                            company: {
                              ...cms.company,
                              footer: {
                                ...(cms.company.footer || DEFAULT_FOOTER),
                                quickLinks: curLinks,
                              },
                            },
                          });
                        }}
                        placeholder="URL or anchor (e.g. #contact)"
                        className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono text-slate-600"
                      />
                      <button
                        onClick={() => {
                          const curLinks = [...(cms.company.footer?.quickLinks || DEFAULT_FOOTER.quickLinks || [])];
                          const updated = curLinks.filter((_, i) => i !== lIdx);
                          setCms({
                            ...cms,
                            company: {
                              ...cms.company,
                              footer: {
                                ...(cms.company.footer || DEFAULT_FOOTER),
                                quickLinks: updated,
                              },
                            },
                          });
                        }}
                        className="text-slate-400 hover:text-rose-600 p-1.5"
                        title="Remove link"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Poster Link */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Official Poster Link Text</label>
                  <input
                    type="text"
                    value={cms.company.footer?.posterLinkText || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          footer: {
                            ...(cms.company.footer || DEFAULT_FOOTER),
                            posterLinkText: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="e.g. View Official Services Poster"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Poster Target URL</label>
                  <input
                    type="text"
                    value={cms.company.footer?.posterLinkUrl || ""}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        company: {
                          ...cms.company,
                          footer: {
                            ...(cms.company.footer || DEFAULT_FOOTER),
                            posterLinkUrl: e.target.value,
                          },
                        },
                      })
                    }
                    placeholder="/assets/services-poster.jpg"
                    className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-600"
                  />
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* Tab 7: Client Consultation Leads */}
        {/* ======================================================== */}
        {activeTab === "leads" && cms && (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h2 className="text-xl font-black text-[#061D43]">Incoming Business Inquiries ({cms.leads?.length || 0})</h2>
                <p className="text-xs text-slate-500">Live consultation submissions from the website contact forms</p>
              </div>
              <button
                onClick={async () => {
                  if (confirm("Are you sure you want to clear all inquiries?")) {
                    try {
                      const token = sessionStorage.getItem("vr_admin_auth") || "vr@admin2026";
                      await fetch("/api/lead?id=all", {
                        method: "DELETE",
                        headers: { "x-admin-secret": token },
                      });
                      setCms({ ...cms, leads: [] });
                      setSaveStatus("All inquiries cleared successfully.");
                      setTimeout(() => setSaveStatus(""), 4000);
                    } catch {
                      setCms({ ...cms, leads: [] });
                    }
                  }
                }}
                className="text-xs text-rose-600 hover:text-rose-700 font-bold px-3 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50"
              >
                Clear All Inquiries
              </button>
            </div>

            {(!cms.leads || cms.leads.length === 0) ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                No customer inquiries received yet. New submissions will appear here in real-time.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Client Name</th>
                      <th className="py-3 px-4">Contact Phone</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4">Service Required</th>
                      <th className="py-3 px-4">Client Notes</th>
                      <th className="py-3 px-4">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cms.leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-slate-50">
                        <td className="py-3.5 px-4 text-slate-400 whitespace-nowrap">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[#061D43] whitespace-nowrap">{lead.name}</td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <a href={`tel:${lead.phone}`} className="font-bold text-blue-700 hover:underline">
                            {lead.phone}
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">{lead.email}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold text-[11px]">
                            {lead.service}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 max-w-xs truncate">{lead.message}</td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <a
                            href={`https://wa.me/91${lead.phone.replace(/[^0-9]/g, "")}?text=Hello%20${encodeURIComponent(lead.name)},%20this%20is%20VR%20Associates%20following%20up%20on%20your%20compliance%20inquiry.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] inline-block"
                          >
                            WhatsApp
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
