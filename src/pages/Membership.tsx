import { useState } from "react";
import { Check, CheckCircle2, CreditCard, Minus, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useSEO } from "../hooks/useSEO";
import { PageHero } from "../components/common/PageHero";
import { SectionHeading } from "../components/common/SectionHeading";
import { MembershipCard } from "../components/cards/MembershipCard";
import { Accordion } from "../components/common/Accordion";
import { ConfirmationModal } from "../components/common/ConfirmationModal";
import { PrimaryButton } from "../components/common/PrimaryButton";
import { SecondaryButton } from "../components/common/SecondaryButton";
import { Reveal } from "../components/common/Reveal";
import { CtaBanner } from "../components/common/CtaBanner";
import { PlanFinderQuiz } from "../components/membership/PlanFinderQuiz";
import { membershipPlans, comparisonRows, membershipFaqs } from "../data/memberships";
import type { MembershipPlan } from "../types";
import { useMember } from "../context/MemberContext";
import { formatDate } from "../utils/format";

function CellValue({ val, highlight }: { val: string | boolean; highlight?: boolean }) {
  if (val === true) {
    return (
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${highlight ? "bg-lime text-obsidian" : "bg-obsidian text-lime"}`}
        aria-label="Included"
      >
        <Check className="h-4 w-4" />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center text-obsidian/30" aria-label="Not included">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return <span className="text-xs font-medium leading-snug text-obsidian/85">{val}</span>;
}

export function Membership() {
  useSEO(
    "Membership Plans — STARTER, PRO & ELITE",
    "Compare FitForge STARTER, PRO and ELITE sample membership plans with monthly and annual pricing, full feature matrix, and FAQs. Demo selection only — no real payments."
  );

  const { state, selectMembership, removeMembership } = useMember();
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [pendingPlan, setPendingPlan] = useState<MembershipPlan | null>(null);
  const [removeConfirmOpen, setRemoveConfirmOpen] = useState(false);
  const [recommendedPlanId, setRecommendedPlanId] = useState<MembershipPlan["id"] | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Membership Plans · Sample Pricing"
        title={
          <>
            <span className="block">Memberships</span>
            <span className="block text-lime">Made Simple.</span>
          </>
        }
        subtitle="Flexible, transparent sample pricing for every fitness journey—from your first gym session to complete elite coaching and recovery."
        imageId={29392546}
        imageAlt="Atmospheric modern FitForge gym interior with machines and ambient lighting"
        breadcrumbs={[{ label: "Membership Plans" }]}
        aside={
          <div className="rounded-sm border border-lime/30 bg-obsidian/85 p-6 backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-lime">
              <ShieldCheck className="h-4 w-4" /> Demo Promise
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              No real payment processing. Selecting a plan creates a demo membership on your Member Dashboard only.
            </p>
          </div>
        }
      />

      {/* Plan Cards */}
      <section className="bg-obsidian py-16 sm:py-24">
        <div className="container-forge">
          {/* Billing toggle */}
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="inline-flex items-center rounded-sm border border-white/15 bg-graphite p-1.5" role="group" aria-label="Billing frequency">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                aria-pressed={billing === "monthly"}
                className={`rounded-sm px-7 py-3 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  billing === "monthly" ? "bg-lime text-obsidian shadow" : "text-fog hover:text-white"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBilling("annual")}
                aria-pressed={billing === "annual"}
                className={`rounded-sm px-7 py-3 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  billing === "annual" ? "bg-lime text-obsidian shadow" : "text-fog hover:text-white"
                }`}
              >
                Annual Billing
              </button>
            </div>
            <p className="font-mono text-xs text-fog">
              {billing === "monthly"
                ? "Flexible monthly sample rates · Cancel anytime in real life"
                : "Annual sample equivalent — billed once per year · Save $120 to $360 per year"}
            </p>
          </div>

          {/* Current membership banner */}
          {state.membership && (
            <div className="mx-auto mt-10 max-w-3xl rounded-sm border border-lime/40 bg-lime/[0.07] p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-lime" />
                  <div>
                    <p className="font-heading text-base font-bold uppercase text-white">
                      Active Demo Selection: {state.membership.planName} ({state.membership.billing})
                    </p>
                    <p className="mt-1 text-xs text-fog">
                      {state.membership.billingSummary} · Selected {formatDate(state.membership.selectedAt)}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <PrimaryButton to="/dashboard" size="sm" showArrow>
                    Dashboard
                  </PrimaryButton>
                  <button
                    type="button"
                    onClick={() => setRemoveConfirmOpen(true)}
                    className="rounded-sm border border-white/20 px-3 py-2.5 font-heading text-[11px] font-semibold uppercase tracking-wider text-fog hover:text-white cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
            {membershipPlans.map((plan) => (
              <div key={plan.id} id={`plan-${plan.id}`} className="scroll-mt-36">
                <MembershipCard
                  plan={plan}
                  billing={billing}
                  isCurrent={state.membership?.planId === plan.id}
                  recommended={recommendedPlanId === plan.id}
                  onSelect={(p) => setPendingPlan(p)}
                />
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center font-mono text-[11px] leading-relaxed text-fog">
            All prices shown are realistic editable sample rates created for demonstration—not actual gym market prices or quotes. No card details are collected.
          </p>

          {/* Interactive Plan Finder Quiz */}
          <div className="mt-16">
            <PlanFinderQuiz
              onRevealPlan={(planId) => {
                setRecommendedPlanId(planId);
                const target = document.getElementById(`plan-${planId}`);
                if (target) {
                  setTimeout(() => {
                    target.scrollIntoView({ behavior: "smooth", block: "center" });
                  }, 60);
                }
              }}
            />
          </div>
        </div>
      </section>

      {/* Feature comparison on LIGHT */}
      <section className="bg-bone py-24 text-obsidian sm:py-32">
        <div className="container-forge">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Side-by-Side Comparison"
              title="Compare Every Detail."
              subtitle="Use this feature matrix to see exactly what's included in each sample plan. Scroll sideways on smaller screens."
            />
          </Reveal>

          <div className="mt-12 overflow-x-auto rounded-sm border border-obsidian/15 bg-white shadow-sm">
            <table className="w-full min-w-[760px] border-collapse text-left" aria-label="Membership feature comparison">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-10 w-[28%] bg-bone px-6 py-6 font-heading text-xs font-bold uppercase tracking-[0.16em] text-obsidian/70 border-b border-obsidian/15"
                  >
                    Features & Benefits
                  </th>
                  {membershipPlans.map((p) => (
                    <th
                      key={p.id}
                      scope="col"
                      className={`w-[24%] border-b border-obsidian/15 px-6 py-6 text-center align-top ${
                        p.highlight ? "bg-obsidian text-white" : "bg-white text-obsidian"
                      }`}
                    >
                      <span className="block font-heading text-2xl font-bold uppercase tracking-tight">{p.name}</span>
                      <span className={`mt-1 block font-mono text-xs ${p.highlight ? "text-lime" : "text-obsidian/60"}`}>
                        ${billing === "monthly" ? p.monthlyPrice : p.annualMonthlyEquivalent}/mo · {billing}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, idx) => (
                  <tr key={row.feature} className={idx % 2 === 0 ? "bg-white" : "bg-bone/50"}>
                    <th
                      scope="row"
                      className={`sticky left-0 z-10 px-6 py-5 font-medium text-sm text-obsidian border-b border-obsidian/10 ${
                        idx % 2 === 0 ? "bg-white" : "bg-bone"
                      }`}
                    >
                      {row.feature}
                    </th>
                    <td className="px-6 py-5 text-center border-b border-obsidian/10">
                      <CellValue val={row.starter} />
                    </td>
                    <td className={`px-6 py-5 text-center border-b border-obsidian/10 ${idx % 2 === 0 ? "bg-lime/[0.07]" : "bg-lime/[0.11]"}`}>
                      <CellValue val={row.pro} highlight />
                    </td>
                    <td className="px-6 py-5 text-center border-b border-obsidian/10">
                      <CellValue val={row.elite} />
                    </td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="sticky left-0 z-10 bg-bone px-6 py-6 font-heading text-xs font-bold uppercase tracking-wider text-obsidian">
                    Choose Your Plan
                  </th>
                  {membershipPlans.map((p) => (
                    <td key={p.id} className={`px-6 py-6 text-center ${p.highlight ? "bg-lime/[0.05]" : ""}`}>
                      <button
                        type="button"
                        onClick={() => setPendingPlan(p)}
                        className={`rounded-sm px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                          p.highlight
                            ? "bg-obsidian text-lime hover:bg-graphite"
                            : "border border-obsidian bg-obsidian text-white hover:bg-lime hover:text-obsidian hover:border-lime"
                        }`}
                      >
                        {state.membership?.planId === p.id ? "Selected ✓" : `Select ${p.name}`}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Included everywhere */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Demo Integrity", desc: "Zero payment collection or personal billing risk." },
              { icon: CreditCard, title: "Editable Pricing", desc: "Change sample rates in one clean data file." },
              { icon: Users, title: "Community Culture", desc: "Inclusive atmosphere from day one." },
              { icon: Sparkles, title: "Local Persistence", desc: "Your selection survives page refreshes." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-sm border border-obsidian/12 bg-white p-5">
                  <Icon className="h-5 w-5 text-obsidian" />
                  <h3 className="mt-3 font-heading text-sm font-bold uppercase tracking-wider text-obsidian">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-obsidian/65">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-obsidian py-24 sm:py-32">
        <div className="container-forge grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-lime">Membership FAQs</p>
            <h2 className="mt-4 display-lg text-white">Questions? Answered.</h2>
            <p className="mt-5 text-sm leading-relaxed text-fog sm:text-base">
              Everything you need to know about how demo memberships, sample billing, and saved plans work on this website.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SecondaryButton to="/contact?topic=membership">Contact Us</SecondaryButton>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={membershipFaqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* Membership inquiry CTA */}
      <section className="bg-graphite py-20 border-t border-white/10">
        <div className="container-forge flex flex-col items-start justify-between gap-8 rounded-sm border border-white/12 bg-obsidian p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-lime">Membership Inquiry</p>
            <h2 className="mt-3 display-md text-white">Still Comparing Options?</h2>
            <p className="mt-3 text-sm leading-relaxed text-fog sm:text-base">
              Simulate sending a membership question to our team with your specific questions about plans, classes, or corporate memberships. Form validation and demo confirmation included.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <PrimaryButton to="/contact?topic=membership" size="lg" showArrow>
              Send Membership Inquiry
            </PrimaryButton>
            <SecondaryButton to="/calculator" size="lg">
              Try Calculator
            </SecondaryButton>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Ready To Begin?"
        title="Join The Forge."
        accentText="Demo Style."
        description="Pick a plan above and see it appear instantly on your interactive Member Dashboard."
        imageId={1552101}
        primaryLabel="Visit Member Dashboard"
        primaryTo="/dashboard"
        secondaryLabel="Explore Programs"
        secondaryTo="/programs"
      />

      {/* Confirmation Modal for selecting a plan */}
      <ConfirmationModal
        open={Boolean(pendingPlan)}
        onClose={() => setPendingPlan(null)}
        onConfirm={() => {
          if (pendingPlan) selectMembership(pendingPlan.id, billing);
        }}
        title={pendingPlan ? `Select ${pendingPlan.name} Plan?` : "Select Plan"}
        confirmLabel="Confirm Demo Membership"
        cancelLabel="Go Back"
      >
        {pendingPlan && (
          <div className="space-y-3 rounded-sm border border-white/10 bg-obsidian p-4 text-xs">
            <div className="flex justify-between">
              <span className="text-fog">Selected Plan</span>
              <span className="font-heading font-bold text-white">{pendingPlan.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fog">Billing Cycle</span>
              <span className="font-medium text-white capitalize">{billing}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fog">Sample Price</span>
              <span className="font-bold text-lime">
                ${billing === "monthly" ? pendingPlan.monthlyPrice : pendingPlan.annualMonthlyEquivalent}/mo
                {billing === "annual" ? ` ($${pendingPlan.annualTotal}/yr)` : ""}
              </span>
            </div>
            <p className="border-t border-white/10 pt-3 leading-relaxed text-fog">
              This saves a demo membership to your browser's LocalStorage and updates your Member Dashboard. No payment information is requested and no real charge will ever occur.
            </p>
          </div>
        )}
      </ConfirmationModal>

      <ConfirmationModal
        open={removeConfirmOpen}
        onClose={() => setRemoveConfirmOpen(false)}
        onConfirm={removeMembership}
        title="Remove Demo Membership?"
        message="Your selected demo membership will be removed from your Member Dashboard. You can choose another plan anytime."
        confirmLabel="Yes, Remove Plan"
        variant="default"
      />

    </>
  );
}
