import { Switch, Route } from "wouter";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StudentProvider } from "@/context/StudentContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}

import { ConfigError } from "@/components/ConfigError";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/login" component={Login} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  const isConfigured = 
    import.meta.env.VITE_SUPABASE_URL && 
    import.meta.env.VITE_SUPABASE_URL !== "REPLACE_WITH_YOUR_SUPABASE_URL" &&
    import.meta.env.VITE_SUPABASE_ANON_KEY &&
    import.meta.env.VITE_SUPABASE_ANON_KEY !== "REPLACE_WITH_YOUR_ANON_PUBLIC_KEY";

  if (!isConfigured) {
    return <ConfigError />;
  }

  return (
    <TooltipProvider>
      <StudentProvider>
        <Router />
      </StudentProvider>
    </TooltipProvider>
  );
}

export default App;
