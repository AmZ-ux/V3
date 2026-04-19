import { Bus, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useGreeting } from "@/hooks/useGreeting";

export function GreetingHeader() {
  const greeting = useGreeting();
  const navigate = useNavigate();

  return (
    <header className="h-[200px] bg-[linear-gradient(135deg,#0A4B2F_0%,#127A4B_100%)] p-5 pt-12">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
            <Bus className="h-[22px] w-[22px] text-white" />
          </div>
          <div>
            <p className="text-[15px] text-white/85">{greeting}</p>
            <h1 className="text-h1 font-extrabold leading-tight text-white">Painel Admin</h1>
          </div>
        </div>
        <button
          aria-label="Configurações"
          type="button"
          onClick={() => navigate("/configuracoes")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15"
        >
          <Settings className="h-[22px] w-[22px] text-white" />
        </button>
      </div>
    </header>
  );
}
