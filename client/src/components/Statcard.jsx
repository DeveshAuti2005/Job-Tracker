
import { Card, CardContent } from "@/components/ui/card";

function StatCard({ title, value, icon: Icon, description }) {
  return (
    <Card className="border border-slate-200 shadow-sm rounded-xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          {Icon && (
            <div className="rounded-lg bg-violet-50 p-2 text-violet-600">
              <Icon size={19} />
            </div>
          )}
        </div>

        <h2 className="mt-4 text-3xl font-bold tracking-tight">
          {value}
        </h2>

        <p className="mt-2 text-xs text-slate-500">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}

export default StatCard;
