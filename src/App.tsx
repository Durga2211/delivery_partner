import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import SuperAppDashboard from "./pages/SuperAppDashboard";
import Services from "./pages/Services";
import MultiServiceOrders from "./pages/MultiServiceOrders";
import Map from "./pages/Map";
import Earnings from "./pages/Earnings";
import Support from "./pages/Support";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<SuperAppDashboard />} />
          <Route path="/services" element={<Services />} />
          <Route path="/orders" element={<MultiServiceOrders />} />
          <Route path="/map" element={<Map />} />
          <Route path="/earnings" element={<Earnings />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
