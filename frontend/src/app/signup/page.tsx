"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles, Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OnboardingStepper } from "@/components/onboarding/OnboardingStepper";
import { RoleStep } from "@/components/onboarding/RoleStep";
import { UsageStep } from "@/components/onboarding/UsageStep";
import { ExperienceStep } from "@/components/onboarding/ExperienceStep";
import type { UserRole, ExperienceLevel } from "@/types/user";
import type { OutputFormat } from "@/types/generation";
import { registerUser } from "@/lib/api/auth";

const accountSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
type AccountForm = z.infer<typeof accountSchema>;

const STEP_LABELS = ["Account", "Your role", "Use cases", "Experience"];

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole | null>(null);
  const [usage, setUsage] = useState<OutputFormat[]>([]);
  const [experience, setExperience] = useState<ExperienceLevel | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
  } = useForm<AccountForm>({ resolver: zodResolver(accountSchema) });

  const handleNext = async () => {
    if (step === 0) {
      const valid = await trigger();
      if (!valid) return;
    }
    if (step === 1 && !role) return;
    if (step === 2 && usage.length === 0) return;
    if (step === 3) {
      // Final step — save profile and redirect
      try {
        const { email, password, name } = getValues();
        await registerUser(email, password, name);
      } catch (e) {
        console.warn("FastAPI backend offline or registration failed. Continuing in Mock mode.");
      }
      router.push("/chat");
      return;
    }
    setStep((s) => s + 1);
  };

  const canProceed = () => {
    if (step === 1) return !!role;
    if (step === 2) return usage.length > 0;
    if (step === 3) return !!experience;
    return true;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xl font-semibold text-foreground">ContentForge</span>
        </div>

        <OnboardingStepper steps={STEP_LABELS} currentStep={step} />

        <div className="rounded-2xl border border-border bg-card p-8">
          {/* Step 0: Account */}
          {step === 0 && (
            <form id="account-form" onSubmit={handleSubmit(handleNext)}>
              <h2 className="text-2xl font-bold text-foreground mb-1">Create your account</h2>
              <p className="text-muted-foreground text-sm mb-6">It&apos;s free. No credit card required.</p>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    placeholder="Arjun Mehta"
                    className="bg-background border-border focus-visible:ring-primary"
                    {...register("name")}
                  />
                  {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="bg-background border-border focus-visible:ring-primary"
                    {...register("email")}
                  />
                  {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="bg-background border-border focus-visible:ring-primary pr-10"
                      {...register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                </div>
              </div>
            </form>
          )}

          {/* Step 1: Role */}
          {step === 1 && <RoleStep value={role} onChange={setRole} />}

          {/* Step 2: Usage */}
          {step === 2 && <UsageStep value={usage} onChange={setUsage} />}

          {/* Step 3: Experience */}
          {step === 3 && <ExperienceStep value={experience} onChange={setExperience} />}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between mt-4 gap-3">
          {step > 0 ? (
            <Button
              variant="outline"
              onClick={() => setStep((s) => s - 1)}
              className="border-border text-muted-foreground gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          ) : (
            <div />
          )}

          <Button
            onClick={step === 0 ? handleSubmit(handleNext) : handleNext}
            disabled={!canProceed()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 min-w-[120px]"
          >
            {step === STEP_LABELS.length - 1 ? "Finish setup" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {step === 0 && (
          <p className="text-center text-sm text-muted-foreground mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
