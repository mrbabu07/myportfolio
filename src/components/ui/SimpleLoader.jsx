import { Code } from "lucide-react";

export default function SimpleLoader() {
  return (
    <div className="fixed inset-0 z-50 bg-background-light dark:bg-background-dark flex items-center justify-center">
      <div className="text-center">
        {/* Simple rotating logo */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-tr from-primary to-accent-purple flex items-center justify-center animate-spin">
          <Code className="w-8 h-8 text-white" />
        </div>

        {/* Loading text */}
        <p className="text-slate-600 dark:text-slate-400 text-sm animate-pulse">
          Loading Portfolio...
        </p>
      </div>
    </div>
  );
}
