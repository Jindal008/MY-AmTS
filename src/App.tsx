/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.tsx";
import Home from "./pages/Home.tsx";
import RouteExplorer from "./pages/Routes.tsx";
import Schedules from "./pages/Schedules.tsx";
import Schemes from "./pages/Schemes.tsx";
import LiveTracking from "./pages/LiveTracking.tsx";
import DriverMode from "./pages/DriverMode.tsx";
import Alerts from "./pages/Alerts.tsx";
import Admin from "./pages/Admin.tsx";
import Feedback from "./pages/Feedback.tsx";
import FAQ from "./pages/FAQ.tsx";
import Auth from "./pages/Auth.tsx";
import { AuthProvider } from "./contexts/AuthContext.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";
import NotificationManager from "./components/NotificationManager.tsx";

import { useEffect } from "react";

export default function App() {
  // Add Outfit font
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@400;500;600;700;800;900&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, []);

  return (
    <AuthProvider>
      <NotificationManager />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/routes" element={<RouteExplorer />} />
            <Route path="/schedules" element={<Schedules />} />
            <Route path="/faq" element={<FAQ />} />
            
            {/* Protected Routes */}
            <Route path="/schemes" element={<ProtectedRoute><Schemes /></ProtectedRoute>} />
            <Route path="/live" element={<ProtectedRoute><LiveTracking /></ProtectedRoute>} />
            <Route path="/driver" element={<ProtectedRoute><DriverMode /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
            <Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  );
}

