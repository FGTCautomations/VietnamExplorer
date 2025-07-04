import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Home from "@/pages/Home";
import Payment from "@/pages/Payment";
import Admin from "@/pages/Admin";
import Support from "@/pages/Support";
import Stories from "@/pages/Stories";
import { Camera } from "@/pages/Camera";
import DestinationDetail from "@/pages/DestinationDetail";
import AttractionDetail from "@/pages/AttractionDetail";
import Saved from "@/pages/Saved";
import Offline from "@/pages/Offline";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-lightBg to-white">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/payment" component={Payment} />
      
      {/* Protected routes */}
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route component={Landing} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/destinations/:slug" component={DestinationDetail} />
          <Route path="/attraction/:id" component={AttractionDetail} />
          <Route path="/saved" component={Saved} />
          <Route path="/offline" component={Offline} />
          <Route path="/support" component={Support} />
          <Route path="/stories" component={Stories} />
          <Route path="/camera" component={Camera} />
          {user?.isAdmin && <Route path="/admin" component={Admin} />}
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
