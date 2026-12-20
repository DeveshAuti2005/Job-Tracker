
import { useEffect, useState } from "react";

import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import API from "../api/axios";

import Sidebar from "../components/Sidebar";
import StatCard from "../components/Statcard";
import DashboardHeader from "../components/DashboardHeader";
import ApplicationTable from "../components/ApplicationTable";
import ApplicationChart from "../components/ApplicationChart";
import ApplicationForm from "../components/ApplicationForm";

function Dashboard() {
  const [applications, setApplications] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setError("");

        const response = await API.get("/applications");

        setApplications(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load applications. Please check your server."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [refreshKey]);

  const totalApplications = applications.length;

  const totalInterviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const totalSelected = applications.filter(
    (app) => app.status === "Selected"
  ).length;

  const totalRejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const handleAddApplication = () => {
    setSelectedApplication(null);
    setIsFormOpen(true);
  };

  const handleEdit = (application) => {
    setSelectedApplication(application);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedApplication(null);
  };

  const handleSaveSuccess = () => {
    setRefreshKey((previous) => previous + 1);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl space-y-8">

          <DashboardHeader
            onAddApplication={handleAddApplication}
          />

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Applications"
              value={loading ? "..." : totalApplications}
              icon={BriefcaseBusiness}
              description="All your job applications"
            />

            <StatCard
              title="Interviews"
              value={loading ? "..." : totalInterviews}
              icon={CalendarDays}
              description="Applications in interview stage"
            />

            <StatCard
              title="Selected"
              value={loading ? "..." : totalSelected}
              icon={CheckCircle2}
              description="Successful applications"
            />

            <StatCard
              title="Rejected"
              value={loading ? "..." : totalRejected}
              icon={XCircle}
              description="Applications not selected"
            />
          </section>

          <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <ApplicationChart applications={applications} />

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Application Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your current job application progress.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Total Applications
                  </span>
                  <span className="font-semibold">
                    {totalApplications}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Interviews
                  </span>
                  <span className="font-semibold">
                    {totalInterviews}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Selected
                  </span>
                  <span className="font-semibold">
                    {totalSelected}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Rejected
                  </span>
                  <span className="font-semibold">
                    {totalRejected}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-900">
                Recent Applications
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage your job applications.
              </p>
            </div>

            <ApplicationTable
              refreshKey={refreshKey}
              onEdit={handleEdit}
              onStatusChange={handleSaveSuccess}
            />
          </section>

        </div>
      </main>

      <ApplicationForm
        open={isFormOpen}
        onClose={handleCloseForm}
        onSuccess={handleSaveSuccess}
        application={selectedApplication}
      />
    </div>
  );
}

export default Dashboard;
