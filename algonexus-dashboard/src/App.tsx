import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "@/components/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import LoginPage from "@/pages/LoginPage";
import ProtectedRoute from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import Aptitude from "./pages/Aptitude";
import CoreSubjects from "./pages/CoreSubjects";
import SoftSkills from "./pages/SoftSkills";
import LastMinutePrep from "./pages/LastMinutePrep";
import Roadmaps from "./pages/Roadmaps";
import Dashboard from "./pages/Dashboard";
import TopicProblems from "./pages/TopicProblems";
import NotFound from "./pages/NotFound";
import AptitudeTest from "./pages/AptitudeTest";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          {/* AuthProvider must be inside BrowserRouter so
              useNavigate works inside AuthContext if needed */}
          <AuthProvider>
            <div className="min-h-screen bg-background">
              <Navbar />
              <Routes>

                {/* ── Public Routes ── */}
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<LoginPage />} />

                {/* ── Protected Routes ── */}
                <Route path="/aptitude" element={
                  <ProtectedRoute><Aptitude /></ProtectedRoute>
                } />
                <Route path="/core-subjects" element={
                  <ProtectedRoute><CoreSubjects /></ProtectedRoute>
                } />
                <Route path="/soft-skills" element={
                  <ProtectedRoute><SoftSkills /></ProtectedRoute>
                } />
                <Route path="/last-minute" element={
                  <ProtectedRoute><LastMinutePrep /></ProtectedRoute>
                } />
                <Route path="/roadmaps" element={
                  <ProtectedRoute><Roadmaps /></ProtectedRoute>
                } />
                <Route path="/dashboard" element={
                  <ProtectedRoute><Dashboard /></ProtectedRoute>
                } />
                <Route path="/aptitude-test/:topic" element={
                  <ProtectedRoute><AptitudeTest /></ProtectedRoute>
                } />
                <Route path="/topic/:id" element={
                  <ProtectedRoute><TopicProblems /></ProtectedRoute>
                } />
                <Route path="/company/:id" element={
                  <ProtectedRoute><TopicProblems /></ProtectedRoute>
                } />

                <Route path="*" element={<NotFound />} />

              </Routes>
            </div>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;