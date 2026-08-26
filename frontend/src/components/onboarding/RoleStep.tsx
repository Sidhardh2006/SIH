"use client";

import { cn } from "@/lib/utils";
import { type UserRole, ROLE_LABELS, ROLE_DESCRIPTIONS } from "@/types/user";
import { Mic, TrendingUp, GraduationCap, Building2, MoreHorizontal } from "lucide-react";

const ROLE_ICONS: Record<UserRole, React.ElementType> = {
  content_creator: Mic,
  marketer: TrendingUp,
  student: GraduationCap,
  business_agency: Building2,
  other: MoreHorizontal,
};

interface RoleStepProps {
  value: UserRole | null;
  onChange: (r: UserRole) => void;
}

const ROLES: UserRole[] = ["content_creator", "marketer", "student", "business_agency", "other"];

export function RoleStep({ value, onChange }: RoleStepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">What best describes you?</h2>
      <p className="text-muted-foreground text-sm mb-6">We&apos;ll tailor your experience to your needs.</p>
      <div className="space-y-3">
        {ROLES.map((role) => {
          const Icon = ROLE_ICONS[role];
          const selected = value === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onChange(role)}
              className={cn(
                "w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                selected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/40 hover:bg-card/80"
              )}
            >
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", selected ? "bg-primary/20" : "bg-muted")}>
                <Icon className={cn("w-5 h-5", selected ? "text-primary" : "text-muted-foreground")} />
              </div>
              <div>
                <p className={cn("font-medium text-sm", selected ? "text-foreground" : "text-foreground/80")}>{ROLE_LABELS[role]}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{ROLE_DESCRIPTIONS[role]}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
