
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const COLORS = {
  Applied: "#6366f1",
  Interview: "#f59e0b",
  Selected: "#10b981",
  Rejected: "#ef4444",
};

function ApplicationChart({ applications = [] }) {
  const statuses = ["Applied", "Interview", "Selected", "Rejected"];

  const chartData = statuses.map((status) => ({
    name: status,
    value: applications.filter(
      (application) => application.status === status
    ).length,
  }));

  const hasData = chartData.some((item) => item.value > 0);

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">
          Application Overview
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Breakdown by application status
        </p>
      </CardHeader>

      <CardContent>
        {hasData ? (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[entry.name]}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
            Add applications to see your chart.
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default ApplicationChart;
