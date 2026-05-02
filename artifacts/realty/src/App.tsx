import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Properties from "@/pages/Properties";
import PropertyDetail from "@/pages/PropertyDetail";
import Sell from "@/pages/Sell";
import About from "@/pages/About";
import SavedProperties from "@/pages/SavedProperties";
import UserProfile from "@/pages/UserProfile";
import ListProperty from "@/pages/ListProperty";
import MarketInsights from "@/pages/MarketInsights";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatBot } from "@/components/ChatBot";
import { AuthProvider } from "@/context/AuthContext";
import { PriceAlertProvider } from "@/context/PriceAlertContext";
import { RecentlyViewedProvider } from "@/context/RecentlyViewedContext";
import { NotificationBanner } from "@/components/NotificationBanner";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/properties" component={Properties} />
          <Route path="/property/:id" component={PropertyDetail} />
          <Route path="/sell" component={Sell} />
          <Route path="/about" component={About} />
          <Route path="/saved" component={SavedProperties} />
          <Route path="/profile" component={UserProfile} />
          <Route path="/list-property" component={ListProperty} />
          <Route path="/market" component={MarketInsights} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <PriceAlertProvider>
            <RecentlyViewedProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                <Router />
              </WouterRouter>
              <NotificationBanner />
              <Toaster />
            </RecentlyViewedProvider>
          </PriceAlertProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
