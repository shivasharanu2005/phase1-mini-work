import { AlertCircle, Terminal } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function ConfigError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full space-y-4">
        <Alert variant="destructive" className="border-2">
          <AlertCircle className="h-5 w-5" />
          <AlertTitle className="text-lg font-bold">Supabase Config Missing</AlertTitle>
          <AlertDescription className="mt-2 text-sm opacity-90">
            Your Supabase credentials are not set in the <code>.env</code> file. The application cannot connect to the database.
          </AlertDescription>
        </Alert>
        
        <div className="bg-card border rounded-lg p-6 space-y-4 shadow-lg">
          <h3 className="font-semibold flex items-center gap-2">
            <Terminal className="h-4 w-4" /> 
            How to fix:
          </h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>Open the <code>.env</code> file in your project.</li>
            <li>Add your <code>VITE_SUPABASE_URL</code>.</li>
            <li>Add your <code>VITE_SUPABASE_ANON_KEY</code>.</li>
            <li>Restart the development server.</li>
          </ol>
          
          <Button 
            className="w-full mt-4" 
            onClick={() => window.location.reload()}
          >
            I've added them, refresh page
          </Button>
        </div>
      </div>
    </div>
  );
}
