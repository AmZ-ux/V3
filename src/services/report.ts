import { formatMonthYearTitle } from "@/utils/currency";

interface ReportRow {
  nome: string;
  rota: string;
  valor: number;
  status: string;
}

interface ReportPayload {
  month: number;
  year: number;
  rows: ReportRow[];
  received: number;
  expected: number;
}

export function downloadMonthlyReportCsv(payload: ReportPayload): void {
  const header = [
    "Relatorio Van Ease Pay",
    `Mes: ${formatMonthYearTitle(payload.month, payload.year)}`,
    `Recebido: ${payload.received.toFixed(2)}`,
    `Esperado: ${payload.expected.toFixed(2)}`,
    "",
    "Nome;Rota;Valor;Status",
  ];

  const lines = payload.rows.map((row) => `${row.nome};${row.rota};${row.valor.toFixed(2)};${row.status}`);
  const content = [...header, ...lines].join("\n");
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `relatorio-${payload.year}-${String(payload.month).padStart(2, "0")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
