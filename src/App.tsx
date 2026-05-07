import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteLayout } from "@/components/SiteLayout";
import { AmbientAudioProvider } from "@/components/AmbientAudio";
import Index from "./pages/Index.tsx";
import Scholars from "./pages/Scholars.tsx";
import ScholarProfile from "./pages/ScholarProfile.tsx";
import Services from "./pages/Services.tsx";
import ServiceDetail from "./pages/ServiceDetail.tsx";
import Booking from "./pages/Booking.tsx";
import BookingConfirmed from "./pages/BookingConfirmed.tsx";
import Library from "./pages/Library.tsx";
import Kids from "./pages/Kids.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AmbientAudioProvider>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/scholars" element={<Scholars />} />
            <Route path="/scholars/:id" element={<ScholarProfile />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/book" element={<Booking />} />
            <Route path="/booking/confirmed" element={<BookingConfirmed />} />
            <Route path="/library" element={<Library />} />
            <Route path="/kids" element={<Kids />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SiteLayout>
        </AmbientAudioProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
