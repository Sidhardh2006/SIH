"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sparkles, User, Bell, Shield, Palette, ArrowLeft, Check, Moon, Sun, Flame, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle, THEMES } from "@/components/ThemeToggle";
import { MOCK_USER } from "@/lib/mock-data";
import { ROLE_LABELS } from "@/types/user";
import { OUTPUT_FORMAT_LABELS, OUTPUT_FORMAT_COLORS } from "@/types/generation";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [inAppNotifs, setInAppNotifs] = useState(true);
  const [newsletter, setNewsletter] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/chat">
              <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 transition-all">
                <ArrowLeft className="w-4 h-4" />
              </button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-semibold text-sm text-foreground">Settings</span>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar nav */}
          <aside className="w-full md:w-48 shrink-0">
            <nav className="flex md:flex-col gap-1 overflow-x-auto">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors text-left shrink-0",
                    activeSection === id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main content */}
          <div className="flex-1 space-y-6">
            {/* Profile section */}
            {activeSection === "profile" && (
              <section className="space-y-4">
                <h2 className="text-lg font-bold text-foreground">Profile Settings</h2>
                <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <User className="w-7 h-7 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{MOCK_USER.name}</p>
                      <p className="text-sm text-muted-foreground">{MOCK_USER.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Full name</Label>
                      <Input defaultValue={MOCK_USER.name} className="bg-background border-border focus-visible:ring-primary" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Email</Label>
                      <Input defaultValue={MOCK_USER.email} type="email" className="bg-background border-border focus-visible:ring-primary" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs">Role</Label>
                    <p className="text-sm text-foreground px-3 py-2 rounded-lg border border-border bg-muted">{ROLE_LABELS[MOCK_USER.role]}</p>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs">Primary output formats</Label>
                    <div className="flex flex-wrap gap-1.5">
                      {MOCK_USER.primaryUsage.map((f) => (
                        <span key={f} className={cn("text-xs px-2.5 py-1 rounded-full border font-medium", OUTPUT_FORMAT_COLORS[f])}>
                          {OUTPUT_FORMAT_LABELS[f]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button onClick={handleSave} size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                      {saved ? <Check className="w-3.5 h-3.5" /> : null}
                      {saved ? "Saved" : "Save changes"}
                    </Button>
                  </div>
                </div>
              </section>
            )}

            {/* Notifications */}
            {activeSection === "notifications" && (
              <section className="space-y-4">
                <h2 className="text-lg font-bold text-foreground">Notification Preferences</h2>
                <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">Generation Complete Alerts</p>
                      <p className="text-xs text-muted-foreground">Receive browser notification when bulk generation finishes</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={inAppNotifs}
                      onChange={(e) => setInAppNotifs(e.target.checked)}
                      className="w-4 h-4 rounded accent-primary cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <div>
                      <p className="text-sm font-medium text-foreground">Email Summaries</p>
                      <p className="text-xs text-muted-foreground">Receive weekly digest of generated assets and library updates</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.checked)}
                      className="w-4 h-4 rounded accent-primary cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">Product Updates & AI Trends</p>
                      <p className="text-xs text-muted-foreground">Stay informed on new formats and prompt enhancements</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={newsletter}
                      onChange={(e) => setNewsletter(e.target.checked)}
                      className="w-4 h-4 rounded accent-primary cursor-pointer"
                    />
                  </div>

                  <div className="pt-2">
                    <Button onClick={handleSave} size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                      {saved ? <Check className="w-3.5 h-3.5" /> : null}
                      {saved ? "Saved" : "Save preferences"}
                    </Button>
                  </div>
                </div>
              </section>
            )}

            {/* Security */}
            {activeSection === "security" && (
              <section className="space-y-4">
                <h2 className="text-lg font-bold text-foreground">Security & Passwords</h2>
                <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Current password</Label>
                    <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs">New password</Label>
                      <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Confirm new password</Label>
                      <Input type="password" placeholder="••••••••" className="bg-background border-border" />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <Button onClick={handleSave} size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                      {saved ? <Check className="w-3.5 h-3.5" /> : null}
                      {saved ? "Password updated" : "Update password"}
                    </Button>
                    <span className="text-xs text-muted-foreground">Last changed: 3 months ago</span>
                  </div>
                </div>
              </section>
            )}

            {/* Appearance */}
            {activeSection === "appearance" && (
              <section className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-foreground">Visual Theme & Interface</h2>
                  <p className="text-xs text-muted-foreground mt-0.5">Choose your preferred studio palette. Changes apply instantly across the entire platform.</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
                  <div className="space-y-3">
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Available Studio Themes</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {THEMES.map((t) => {
                        const Icon = t.icon;
                        const isSelected = mounted && theme === t.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setTheme(t.id)}
                            className={cn(
                              "rounded-2xl border p-4 text-left transition-all duration-200 active:scale-95 flex flex-col justify-between gap-3 relative group",
                              isSelected
                                ? "border-primary bg-primary/10 shadow-md shadow-primary/10 ring-1 ring-primary/40"
                                : "border-border bg-card hover:border-primary/40 hover:bg-muted/40"
                            )}
                          >
                            <div className="flex items-center justify-between w-full">
                              <div
                                className={cn(
                                  "w-8 h-8 rounded-xl flex items-center justify-center border",
                                  t.border,
                                  isSelected ? "bg-primary/20" : "bg-muted"
                                )}
                              >
                                <Icon className={cn("w-4 h-4", isSelected ? "text-primary" : "text-foreground/80")} />
                              </div>
                              <span className={cn("w-3 h-3 rounded-full shadow-sm", t.color)} />
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                                {isSelected && <Check className="w-3.5 h-3.5 text-primary ml-auto" />}
                              </div>
                              <p className="text-[11px] text-muted-foreground mt-0.5">{t.desc}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-border">
                    <Button onClick={handleSave} size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                      {saved ? <Check className="w-3.5 h-3.5" /> : null}
                      {saved ? "Theme applied" : "Save preference"}
                    </Button>
                    <span className="text-xs text-muted-foreground">Active: {THEMES.find(t => t.id === theme)?.name || "Midnight Slate"}</span>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

