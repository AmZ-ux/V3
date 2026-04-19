import { FileText, GraduationCap } from "lucide-react";

import { Card } from "@/components/common/Card";
import { DonutChart } from "@/components/common/DonutChart";
import type { Route } from "@/types";

interface Item {
  rota: Route;
  paid: number;
  total: number;
}

export function RouteSummaryGrid({ rows }: { rows: Item[] }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {rows.map((row) => {
        const Icon = row.rota === "CONTRATOS" ? FileText : GraduationCap;
        return (
          <Card key={row.rota} className="h-[100px] p-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-100">
                  <Icon className={`h-5 w-5 ${row.rota === "CONTRATOS" ? "text-gold-500" : "text-brand-700"}`} />
                </span>
                <strong className="text-[14px] text-ink-900">{row.rota}</strong>
              </div>
              <DonutChart value={row.paid} max={row.total} size={48} stroke={5} />
            </div>
            <p className="mt-2 text-[13px] text-ink-500">{row.paid}/{row.total} pagos</p>
          </Card>
        );
      })}
    </div>
  );
}
