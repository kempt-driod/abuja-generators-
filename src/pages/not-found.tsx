import { Link } from "wouter";
import { Button } from "@/components/ui-elements";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-6">
        <AlertCircle size={40} />
      </div>
      <h1 className="text-4xl font-bold text-secondary mb-4">404 - Page Not Found</h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Link href="/">
        <Button size="lg">Return to Homepage</Button>
      </Link>
    </div>
  );
}
