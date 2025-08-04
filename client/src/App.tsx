import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AppProvider } from "@/contexts/AppContext";
import LoginPage from "@/pages/login";
import EnhancedDashboardPage from "@/pages/enhanced-dashboard";
import NotFound from "@/pages/not-found";

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <LoginPage />;
  }
  
  return <EnhancedDashboardPage />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={ProtectedRoute} />
      <Route path="/login" component={LoginPage} />
      <Route path="/dashboard" component={ProtectedRoute} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <AppProvider>
              <Toaster />
              <Router />
            </AppProvider>
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
