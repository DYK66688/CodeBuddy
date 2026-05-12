import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route } from 'react-router-dom';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatedRoutes } from "@/components/AnimatedRoutes";
import { PageTransition } from "@/components/PageTransition";
import { AppLayout } from "@/components/Layout/AppLayout";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Activities from "./pages/Activities";
import Academic from "./pages/Academic";
import ExamPlanner from "./pages/ExamPlanner";
import CareerTracker from "./pages/CareerTracker";
import ThesisManager from "./pages/ThesisManager";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
    },
    mutations: {
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <AnimatedRoutes>
            <Route path="/" element={<PageTransition transition="fade"><Index /></PageTransition>} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<PageTransition transition="slide-fade"><Dashboard /></PageTransition>} />
              <Route path="/activities" element={<PageTransition transition="slide-fade"><Activities /></PageTransition>} />
              <Route path="/academic" element={<PageTransition transition="slide-fade"><Academic /></PageTransition>} />
              <Route path="/exam" element={<PageTransition transition="slide-fade"><ExamPlanner /></PageTransition>} />
              <Route path="/career" element={<PageTransition transition="slide-fade"><CareerTracker /></PageTransition>} />
              <Route path="/thesis" element={<PageTransition transition="slide-fade"><ThesisManager /></PageTransition>} />
            </Route>
            <Route path="*" element={<PageTransition transition="fade"><NotFound /></PageTransition>} />
          </AnimatedRoutes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
