import { BrowserRouter, Route, Routes } from "react-router-dom";

import { TabBarLayout } from "@/layouts/TabBarLayout";
import { HomePage } from "@/pages/HomePage";
import { PassengersPage } from "@/pages/PassengersPage";
import { PaymentsPage } from "@/pages/PaymentsPage";
import { PortalPage } from "@/pages/PortalPage";
import { SettingsPage } from "@/pages/SettingsPage";

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<TabBarLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/passageiros" element={<PassengersPage />} />
          <Route path="/pagamentos" element={<PaymentsPage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route path="/configuracoes" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
