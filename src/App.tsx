import { Route, Routes } from "react-router"

import { AdminPage } from "@/pages/private/AdminPage"
import { ChamaPage } from "@/pages/private/ChamaPage"
import { HomePage } from "@/pages/private/HomePage"
import { JoinPage } from "@/pages/public/JoinPage"
import { LandingPage } from "@/pages/public/LandingPage"
import { PublicContributePage } from "@/pages/public/PublicContributePage"

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/join" element={<JoinPage />} />
      <Route path="/fundraiser" element={<PublicContributePage />} />
      <Route path="/app" element={<HomePage />} />
      <Route path="/app/chama" element={<ChamaPage />} />
      <Route path="/app/admin" element={<AdminPage />} />
    </Routes>
  )
}
