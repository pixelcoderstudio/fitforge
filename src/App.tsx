import { HashRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { MemberProvider } from "./context/MemberContext";
import { MainLayout } from "./layouts/MainLayout";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Programs } from "./pages/Programs";
import { ProgramDetails } from "./pages/ProgramDetails";
import { Trainers } from "./pages/Trainers";
import { TrainerProfile } from "./pages/TrainerProfile";
import { Schedule } from "./pages/Schedule";
import { Membership } from "./pages/Membership";
import { Calculator } from "./pages/Calculator";
import { Dashboard } from "./pages/Dashboard";
import { Journal } from "./pages/Journal";
import { ArticleDetails } from "./pages/ArticleDetails";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <ToastProvider>
      <MemberProvider>
        <HashRouter>
          <Routes>
            <Route element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="programs" element={<Programs />} />
              <Route path="programs/:slug" element={<ProgramDetails />} />
              <Route path="trainers" element={<Trainers />} />
              <Route path="trainers/:slug" element={<TrainerProfile />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="membership" element={<Membership />} />
              <Route path="calculator" element={<Calculator />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="journal" element={<Journal />} />
              <Route path="journal/:slug" element={<ArticleDetails />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </MemberProvider>
    </ToastProvider>
  );
}
