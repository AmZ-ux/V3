import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ScreenHeaderGreen } from "@/components/common/ScreenHeaderGreen";

export function SettingsPage() {
  const navigate = useNavigate();

  return (
    <div>
      <ScreenHeaderGreen className="px-screen pb-5 pt-12">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
          aria-label="Voltar para início"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-h1 font-extrabold text-white">Configurações</h1>
        <p className="text-[13px] text-white/85">Preferências e dados da van</p>
      </ScreenHeaderGreen>

      <div className="px-screen pt-4">
        <div className="space-y-3">
          <div className="rounded-card bg-white p-4 shadow-card">
            <p className="text-[14px] font-semibold text-ink-900">Chave PIX</p>
            <p className="mt-1 text-[13px] text-ink-500">Configure sua chave para mensagens de cobrança.</p>
          </div>
          <div className="rounded-card bg-white p-4 shadow-card">
            <p className="text-[14px] font-semibold text-ink-900">Mensagem padrão</p>
            <p className="mt-1 text-[13px] text-ink-500">Personalize o texto enviado no WhatsApp.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
