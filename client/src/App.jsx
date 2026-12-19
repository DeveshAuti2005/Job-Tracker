
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import {
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
  Clock,
  Video,
  Pencil,
  Save,
  X,
  FileText,
} from "lucide-react";

import API from "./api/axios";

import Dashboard from "./pages/Dashboard";
import Sidebar from "./components/Sidebar";
import ApplicationTable from "./components/ApplicationTable";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

function ApplicationsPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Applications</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage and track all your job applications.
            </p>
          </div>

          <ApplicationTable />
        </div>
      </main>
    </div>
  );
}

function InterviewsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [interviewForm, setInterviewForm] = useState({
    interviewDate: "",
    interviewTime: "",
    interviewType: "",
    interviewNotes: "",
  });

  const fetchInterviews = async () => {
    try {
      setError("");

      const response = await API.get("/applications");

      setApplications(
        (response.data.data || []).filter(
          (application) => application.status === "Interview"
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load interviews. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  // Update application status
  const updateStatus = async (application, newStatus) => {
    try {
      setUpdatingId(application._id);
      setError("");

      await API.put(`/applications/${application._id}`, {
        status: newStatus,
      });

      await fetchInterviews();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update application status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Open interview editing form
  const openInterviewForm = (application) => {
    setEditingId(application._id);

    setInterviewForm({
      interviewDate: application.interviewDate
        ? new Date(application.interviewDate).toISOString().slice(0, 10)
        : "",
      interviewTime: application.interviewTime || "",
      interviewType: application.interviewType || "",
      interviewNotes: application.interviewNotes || "",
    });
  };

  // Save interview details
  const saveInterviewDetails = async (application) => {
    try {
      setUpdatingId(application._id);
      setError("");

      await API.put(`/applications/${application._id}`, {
        interviewDate: interviewForm.interviewDate || null,
        interviewTime: interviewForm.interviewTime,
        interviewType: interviewForm.interviewType,
        interviewNotes: interviewForm.interviewNotes,
      });

      setEditingId(null);
      await fetchInterviews();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save interview details."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">

          {/* Page Heading */}
          <div>
            <h1 className="text-3xl font-bold">Interviews</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Schedule and manage your job interviews.
            </p>
          </div>

          {/* Interview Statistics */}
          <Card className="rounded-xl border-slate-200 shadow-sm">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-xl bg-violet-100 p-3 text-violet-700">
                <CalendarDays size={25} />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">
                  Total Active Interviews
                </p>

                <h2 className="text-3xl font-bold">
                  {loading ? "..." : applications.length}
                </h2>
              </div>
            </CardContent>
          </Card>

          {/* Interview Applications */}
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold">
                Interview Applications
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Manage interview schedules and preparation details.
              </p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {loading ? (
              <Card>
                <CardContent className="py-10 text-center text-muted-foreground">
                  Loading interviews...
                </CardContent>
              </Card>
            ) : applications.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <CalendarDays
                    className="mx-auto mb-3 text-slate-400"
                    size={35}
                  />

                  <h3 className="font-semibold">No interviews yet</h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Applications marked as Interview will appear here.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {applications.map((application) => (
                  <Card
                    key={application._id}
                    className="rounded-xl border-slate-200 shadow-sm"
                  >
                    <CardContent className="space-y-4 p-5">

                      {/* Company Details */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {application.company}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {application.role}
                          </p>
                        </div>

                        <Badge variant="secondary">
                          Interview
                        </Badge>
                      </div>

                      {/* Application Information */}
                      <div className="space-y-2 text-sm text-slate-600">
                        <p className="flex items-center gap-2">
                          <MapPin size={16} />
                          {application.location || "Not specified"}
                        </p>

                        <p className="flex items-center gap-2">
                          <CalendarDays size={16} />
                          Applied on:{" "}
                          {application.applicationDate
                            ? new Date(
                                application.applicationDate
                              ).toLocaleDateString()
                            : "Not specified"}
                        </p>

                        <p className="flex items-center gap-2">
                          <BriefcaseBusiness size={16} />
                          {application.role}
                        </p>
                      </div>

                      {application.jobLink && (
                        <a
                          href={application.jobLink}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-violet-600 hover:underline"
                        >
                          View Job Posting
                        </a>
                      )}

                      {/* Interview Schedule */}
                      <div className="space-y-3 rounded-lg bg-slate-50 p-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-slate-800">
                            Interview Schedule
                          </h4>

                          <Badge variant="outline">
                            {application.interviewDate
                              ? "Scheduled"
                              : "Not Scheduled"}
                          </Badge>
                        </div>

                        <p className="flex items-center gap-2 text-sm text-slate-600">
                          <CalendarDays size={16} />
                          {application.interviewDate
                            ? new Date(
                                application.interviewDate
                              ).toLocaleDateString()
                            : "Date not set"}
                        </p>

                        <p className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock size={16} />
                          {application.interviewTime || "Time not set"}
                        </p>

                        <p className="flex items-center gap-2 text-sm text-slate-600">
                          <Video size={16} />
                          {application.interviewType || "Type not selected"}
                        </p>

                        {application.interviewNotes && (
                          <div className="flex items-start gap-2 text-sm text-slate-600">
                            <FileText size={16} className="mt-0.5 shrink-0" />
                            <p className="whitespace-pre-wrap">
                              {application.interviewNotes}
                            </p>
                          </div>
                        )}

                        <button
                          onClick={() => openInterviewForm(application)}
                          className="flex w-full items-center justify-center gap-2 rounded-md border border-violet-200 bg-white px-4 py-2 text-sm font-medium text-violet-700 hover:bg-violet-50"
                        >
                          <Pencil size={15} />
                          {application.interviewDate ||
                          application.interviewTime ||
                          application.interviewType ||
                          application.interviewNotes
                            ? "Edit Interview Details"
                            : "Schedule Interview"}
                        </button>
                      </div>

                      {/* Interview Editing Form */}
                      {editingId === application._id && (
                        <div className="space-y-4 rounded-lg border border-violet-200 p-4">
                          <h4 className="font-semibold">
                            Edit Interview Details
                          </h4>

                          <div className="space-y-1">
                            <label className="text-sm font-medium">
                              Interview Date
                            </label>

                            <input
                              type="date"
                              value={interviewForm.interviewDate}
                              onChange={(e) =>
                                setInterviewForm({
                                  ...interviewForm,
                                  interviewDate: e.target.value,
                                })
                              }
                              className="h-10 w-full rounded-md border bg-white px-3 text-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-sm font-medium">
                              Interview Time
                            </label>

                            <input
                              type="time"
                              value={interviewForm.interviewTime}
                              onChange={(e) =>
                                setInterviewForm({
                                  ...interviewForm,
                                  interviewTime: e.target.value,
                                })
                              }
                              className="h-10 w-full rounded-md border bg-white px-3 text-sm"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-sm font-medium">
                              Interview Type
                            </label>

                            <select
                              value={interviewForm.interviewType}
                              onChange={(e) =>
                                setInterviewForm({
                                  ...interviewForm,
                                  interviewType: e.target.value,
                                })
                              }
                              className="h-10 w-full rounded-md border bg-white px-3 text-sm"
                            >
                              <option value="">Select interview type</option>
                              <option value="Online">Online</option>
                              <option value="Offline">Offline</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-sm font-medium">
                              Interview Notes
                            </label>

                            <textarea
                              rows={4}
                              maxLength={3000}
                              value={interviewForm.interviewNotes}
                              onChange={(e) =>
                                setInterviewForm({
                                  ...interviewForm,
                                  interviewNotes: e.target.value,
                                })
                              }
                              placeholder="Add preparation notes, meeting links, or instructions..."
                              className="w-full rounded-md border bg-white p-3 text-sm"
                            />
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                saveInterviewDetails(application)
                              }
                              disabled={updatingId === application._id}
                              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-700 disabled:opacity-50"
                            >
                              <Save size={16} />
                              {updatingId === application._id
                                ? "Saving..."
                                : "Save Details"}
                            </button>

                            <button
                              onClick={() => setEditingId(null)}
                              disabled={updatingId === application._id}
                              className="flex items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-slate-100"
                            >
                              <X size={16} />
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Update Application Status */}
                      <div className="border-t pt-4">
                        <label
                          htmlFor={`status-${application._id}`}
                          className="mb-2 block text-sm font-medium"
                        >
                          Update Application Status
                        </label>

                        <select
                          id={`status-${application._id}`}
                          value="Interview"
                          disabled={updatingId === application._id}
                          onChange={(e) =>
                            updateStatus(application, e.target.value)
                          }
                          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm disabled:opacity-50"
                        >
                          <option value="Interview">Interview</option>
                          <option value="Offer Received">Offer Received</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>

                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<ApplicationsPage />} />
        <Route path="/interviews" element={<InterviewsPage />} />
      </Route>

      {/* Invalid routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
