import { useState } from "react";
import { BarChart3, Bell, Clock } from "lucide-react";

import { SectionEyebrow } from "@/components/common/SectionEyebrow";
import { Toast } from "@/components/common/Toast";
import { AdminActionCard } from "@/components/home/AdminActionCard";
import { GestaoGrid } from "@/components/home/GestaoGrid";
import { GreetingHeader } from "@/components/home/GreetingHeader";
import { MonthSummaryCard } from "@/components/home/MonthSummaryCard";
import { OverdueList } from "@/components/home/OverdueList";
import { QuickAnchors } from "@/components/home/QuickAnchors";
import { RouteSummaryGrid } from "@/components/home/RouteSummaryGrid";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { downloadMonthlyReportCsv } from "@/services/report";
import { openWhatsApp } from "@/services/whatsapp";
import { usePaymentStore } from "@/store/usePaymentStore";
import { formatBRL, formatMonthYearTitle } from "@/utils/currency";

export function HomePage() {
  const stats = useDashboardStats();
  const month = usePaymentStore((state) => state.currentMonth);
  const monthPayments = usePaymentStore((state) => state.monthPayments);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2400);
  };

  const notifyOverdue = () => {
    const overdueRows = monthPayments(month.mes, month.ano).filter((row) => row.status === "atrasado");
    if (overdueRows.length === 0) {
      showToast("Nenhum passageiro em atraso.");
      return;
    }

    overdueRows.forEach((row, index) => {
      window.setTimeout(() => {
        openWhatsApp(
          row.passenger.telefone,
          `Oi ${row.passenger.nome}! Sua mensalidade de ${formatMonthYearTitle(month.mes, month.ano)} (${formatBRL(row.payment.valor)}) está em atraso. Pode confirmar o pagamento?`,
        );
      }, index * 800);
    });

    showToast(`Abrindo WhatsApp para ${overdueRows.length} atrasado(s).`);
  };

  const remindPending = () => {
    const message = stats.pendingCount > 0 ? `Lembrete enviado para ${stats.pendingCount} pendente(s).` : "Nenhum pagamento pendente.";
    showToast(message);
  };

  const generateReport = () => {
    const rows = monthPayments(month.mes, month.ano);
    downloadMonthlyReportCsv({
      month: month.mes,
      year: month.ano,
      rows: rows.map((row) => ({
        nome: row.passenger.nome,
        rota: row.passenger.rota,
        valor: row.payment.valor,
        status: row.status,
      })),
      received: stats.totalReceivedInMonth,
      expected: stats.totalExpectedInMonth,
    });
    showToast("Relatório mensal exportado.");
  };

  return (
    <div className="pb-28">
      {toast ? <Toast message={toast} /> : null}
      <GreetingHeader />

      <MonthSummaryCard
        month={month.mes}
        year={month.ano}
        received={stats.totalReceivedInMonth}
        expected={stats.totalExpectedInMonth}
        paid={stats.paidCount}
        pending={stats.pendingCount}
        overdue={stats.overdueCount}
        total={stats.totalCount}
      />
      <QuickAnchors />

      <div className="px-screen">
        <section id="acoes">
          <SectionEyebrow>AÇÕES DO ADMINISTRADOR</SectionEyebrow>

          <AdminActionCard
            variant="danger"
            icon={Bell}
            title="Notificar atrasados"
            subtitle={`Enviar cobrança para ${stats.overdueCount} passageiro(s)`}
            onClick={notifyOverdue}
          />

          <AdminActionCard
            variant="warning"
            icon={Clock}
            title="Lembrar pendentes"
            subtitle={stats.pendingCount > 0 ? `Enviar lembrete para ${stats.pendingCount} passageiro(s)` : "Nenhum pagamento pendente"}
            onClick={remindPending}
          />

          <AdminActionCard
            variant="success"
            icon={BarChart3}
            title="Gerar relatório mensal"
            subtitle={`Resumo de ${formatMonthYearTitle(month.mes, month.ano)}`}
            onClick={generateReport}
          />
        </section>

        <section id="gestao">
          <SectionEyebrow>GESTÃO</SectionEyebrow>
          <GestaoGrid totalPassengers={stats.totalCount} paid={stats.paidCount} total={stats.totalCount} />
        </section>

        <section id="rotas">
          <SectionEyebrow>RESUMO POR ROTA</SectionEyebrow>
          <RouteSummaryGrid rows={stats.routeSummary} />
        </section>

        <section id="atrasados">
          <div className="mb-3 mt-6 flex items-center justify-between">
            <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">EM ATRASO</h2>
            <span className="rounded-pill bg-danger-100 px-2 py-1 text-[12px] font-semibold text-danger-700">{stats.overdueCount}</span>
          </div>

          <OverdueList rows={stats.overdueRows} />
        </section>
      </div>
    </div>
  );
}
