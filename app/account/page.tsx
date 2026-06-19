import {
  Bell,
  CreditCard,
  Package,
  Settings,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import { TopBar } from "@/components/top-bar";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Account · FIGR",
  description: "Your FIGR profile, orders, and drop preferences.",
};

const rows = [
  { icon: Package, label: "Orders", hint: "2 active" },
  { icon: Bell, label: "Drop reminders", hint: "5 set" },
  { icon: CreditCard, label: "Payment methods", hint: "Visa ··42" },
  { icon: ShieldCheck, label: "Authenticity vault", hint: "3 certificates" },
  { icon: Settings, label: "Preferences", hint: "" },
];

export default function AccountPage() {
  return (
    <>
      <TopBar />
      <div className="flex flex-col gap-6 p-5">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-xl font-extrabold text-primary">
            FG
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">Collector</h1>
            <p className="text-sm text-muted-foreground">
              member · since 2024
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="grid grid-cols-3 divide-x divide-border p-0">
            {[
              { value: "12", label: "Owned" },
              { value: "5", label: "Reminders" },
              { value: "2", label: "Saved" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1 py-4"
              >
                <span className="font-mono text-xl font-bold tabular-nums">
                  {stat.value}
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-2">
          {rows.map(({ icon: Icon, label, hint }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-3 rounded-md border border-border bg-card p-4 text-left transition-colors hover:border-muted-foreground/40"
            >
              <Icon size={20} className="text-primary" />
              <span className="flex-1 text-sm font-semibold">{label}</span>
              {hint && (
                <span className="text-xs text-muted-foreground">{hint}</span>
              )}
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
