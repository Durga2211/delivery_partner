import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
  showHeader?: boolean;
  headerTitle?: string;
  headerAction?: ReactNode;
}

export const MobileLayout = ({ 
  children, 
  className, 
  showHeader = false, 
  headerTitle,
  headerAction 
}: MobileLayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      {showHeader && (
        <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <h1 className="text-lg font-bold text-foreground">{headerTitle}</h1>
            {headerAction}
          </div>
        </header>
      )}
      <main className={cn("pb-20", className)}>
        {children}
      </main>
    </div>
  );
};