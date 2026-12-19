
import { Bell, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function DashboardHeader({ onAddApplication }) {
  return (
    <header className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track and manage your job search journey.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search applications..."
            className="pl-9 w-full sm:w-64"
          />
        </div>

        <Button variant="outline" size="icon">
          <Bell size={18} />
        </Button>

        <Button onClick={onAddApplication}>
          <Plus size={18} />
          Add Application
        </Button>
      </div>
    </header>
  );
}

export default DashboardHeader;
