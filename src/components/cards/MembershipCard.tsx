import { Check, ShieldCheck, Flame, Award } from "lucide-react";
import type { MembershipPlan } from "../../types";
import { PrimaryButton } from "../common/PrimaryButton";
import { SecondaryButton } from "../common/SecondaryButton";

interface MembershipCardProps {
  plan: MembershipPlan;
  billing: "monthly" | "annual";
  onSelect: (plan: MembershipPlan) => void;
  isCurrent?: boolean;
  recommended?: boolean;
}

export function MembershipCard({ plan, billing, onSelect, isCurrent = false, recommended = false }: MembershipCardProps) {
  const displayPrice =
    billing === "monthly" ? plan.monthlyPrice : plan.annualMonthlyEquivalent;
  const annualSavings = plan.monthlyPrice * 12 - plan.annualTotal;

  const borderClass = recommended
    ? "border-lime bg-graphite ring-2 ring-lime shadow-[0_0_60px_-15px_rgba(198,255,61,0.4)]"
    : isCurrent
    ? "border-lime ring-1 ring-lime"
    : plan.highlight
    ? "border-lime bg-gradient-to-b from-graphite to-obsidian shadow-[0_30px_70px_-30px_rgba(198,255,61,0.25)] lg:-translate-y-3"
    : "border-white/12 bg-graphite hover:border-white/30";

  return (
    <article className={`relative flex h-full flex-col rounded-sm border transition-all duration-300 ${borderClass}`}>
      {plan.highlight && (
        <div className="bg-lime px-6 py-2.5 text-center font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-obsidian">
          Most Popular · Best Value
        </div>
      )}

      <div className="flex flex-1 flex-col p-7 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-sm border ${
              plan.highlight
                ? "border-lime bg-lime text-obsidian"
                : "border-lime/25 bg-obsidian text-lime"
            }`}
          >
            {plan.id === "starter" ? (
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            ) : plan.id === "pro" ? (
              <Flame className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Award className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
            FitForge Membership
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {plan.name}
          </h3>
          {recommended ? (
            <span className="rounded-sm bg-lime px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider text-obsidian">
              ★ Your Best Match
            </span>
          ) : isCurrent ? (
            <span className="rounded-sm bg-lime px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-obsidian">
              Active Demo
            </span>
          ) : plan.highlight ? (
            <span className="rounded-sm border border-lime/30 bg-lime/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-lime">
              Unlimited Classes
            </span>
          ) : (
            <span className="rounded-sm border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fog">
              {plan.badge}
            </span>
          )}
        </div>

        <p className="mt-3 min-h-[44px] text-sm leading-relaxed text-fog">{plan.tagline}</p>

        <div className="mt-7 border-t border-white/10 pt-7">
          <div className="flex items-end gap-2">
            <span className="font-heading text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl">
              ${displayPrice}
            </span>
            <span className="pb-2 font-mono text-xs text-fog">/ month</span>
          </div>
          <p className="mt-2 text-xs text-fog">
            {billing === "monthly" ? (
              "Billed monthly · Sample demo rate"
            ) : (
              <>
                Billed ${plan.annualTotal.toLocaleString()}/year ·{" "}
                <span className="font-medium text-lime">Save ${annualSavings}/yr</span>
              </>
            )}
          </p>
        </div>

        <div className="mt-6 rounded-sm bg-white/[0.04] px-3.5 py-2.5 text-[11px] text-white/80">
          <span className="font-semibold text-lime">Best for:</span> {plan.bestFor}
        </div>

        <ul className="mt-7 flex-1 space-y-3.5" aria-label={`${plan.name} features`}>
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-white/90">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime/15 text-lime">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-9">
          {isCurrent ? (
            <div className="space-y-2.5">
              <PrimaryButton variant="lime" onClick={() => onSelect(plan)} fullWidth>
                Re-select Plan
              </PrimaryButton>
              <SecondaryButton to="/dashboard" size="sm" fullWidth>
                View on Dashboard
              </SecondaryButton>
            </div>
          ) : (
            <PrimaryButton
              variant={plan.highlight ? "lime" : "white"}
              onClick={() => onSelect(plan)}
              fullWidth
              showArrow
            >
              Select {plan.name}
            </PrimaryButton>
          )}
          <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-wider text-fog/70">
            Demo selection · No payment taken
          </p>
        </div>
      </div>
    </article>
  );
}
