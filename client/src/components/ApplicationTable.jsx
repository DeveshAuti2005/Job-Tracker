
import { useEffect, useMemo, useState } from "react";

import {
  ExternalLink,
  Pencil,
  Trash2,
  Search,
  X,
} from "lucide-react";

import API from "../api/axios";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const STATUSES = [
  "Applied",
  "Interview",
  "Offer Received",
  "Selected",
  "Rejected",
  "Joined",
];

function ApplicationTable({
  refreshKey = 0,
  onEdit,
  onStatusChange,
}) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/applications");

      setApplications(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load applications. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [refreshKey]);

  // Update application status directly from the table
  const updateStatus = async (application, newStatus) => {
    if (newStatus === application.status) return;

    try {
      setUpdatingId(application._id);
      setError("");

      await API.put(`/applications/${application._id}`, {
        status: newStatus,
      });

      await fetchApplications();
      onStatusChange?.();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update application status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete application
  const deleteApplication = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await API.delete(`/applications/${id}`);

      await fetchApplications();
      onStatusChange?.();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete application."
      );
    }
  };

  // Status badge styles
  const getStatusVariant = (status) => {
    switch (status) {
      case "Selected":
      case "Joined":
        return "default";
      case "Interview":
      case "Offer Received":
        return "secondary";
      case "Rejected":
        return "destructive";
      default:
        return "outline";
    }
  };

  // Available locations
  const locations = useMemo(() => {
    return [
      ...new Set(
        applications
          .map((app) => app.location)
          .filter(
            (location) =>
              location && location !== "Not specified"
          )
      ),
    ].sort();
  }, [applications]);

  // Search and filter
  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        application.company?.toLowerCase().includes(search) ||
        application.role?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      const matchesLocation =
        locationFilter === "All" ||
        application.location === locationFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLocation
      );
    });
  }, [
    applications,
    searchTerm,
    statusFilter,
    locationFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setLocationFilter("All");
  };

  const hasActiveFilters =
    searchTerm !== "" ||
    statusFilter !== "All" ||
    locationFilter !== "All";

  return (
    <Card className="rounded-xl border-slate-200 shadow-sm">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-lg">
              Recent Applications
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage, search and update your job applications.
            </p>
          </div>

          <span className="text-sm text-muted-foreground">
            {filteredApplications.length} of {applications.length} applications
          </span>
        </div>
      </CardHeader>

      <CardContent>
        {/* Search and filters */}
        <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <Input
              placeholder="Search company or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="All">All Statuses</option>

            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="All">All Locations</option>

            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>

          <Button
            variant="outline"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className="gap-2"
          >
            <X size={16} />
            Clear Filters
          </Button>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading applications...
          </p>
        ) : error ? (
          <p className="py-8 text-center text-sm text-red-500">
            {error}
          </p>
        ) : applications.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No applications found. Add your first application!
          </p>
        ) : filteredApplications.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No matching applications found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-muted-foreground">
                  <th className="p-3 font-medium">Company</th>
                  <th className="p-3 font-medium">Role</th>
                  <th className="p-3 font-medium">Location</th>
                  <th className="p-3 font-medium">Date</th>
                  <th className="p-3 font-medium">Status</th>
                  <th className="p-3 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((application) => (
                  <tr
                    key={application._id}
                    className="border-b last:border-0 hover:bg-slate-50"
                  >
                    <td className="p-3 font-medium">
                      {application.company}
                    </td>

                    <td className="p-3">
                      {application.role}
                    </td>

                    <td className="p-3">
                      {application.location}
                    </td>

                    <td className="p-3 whitespace-nowrap">
                      {application.applicationDate
                        ? new Date(
                            application.applicationDate
                          ).toLocaleDateString()
                        : "—"}
                    </td>

                    <td className="p-3">
                      <div className="min-w-36 space-y-2">
                        <Badge
                          variant={getStatusVariant(application.status)}
                        >
                          {application.status}
                        </Badge>

                        <select
                          value={application.status}
                          disabled={updatingId === application._id}
                          onChange={(e) =>
                            updateStatus(application, e.target.value)
                          }
                          className="h-9 w-full rounded-md border border-input bg-background px-2 text-xs disabled:opacity-50"
                          aria-label={`Update status for ${application.company}`}
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        {updatingId === application._id && (
                          <p className="text-xs text-muted-foreground">
                            Updating...
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit?.(application)}
                          title="Edit application"
                        >
                          <Pencil size={16} />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            deleteApplication(application._id)
                          }
                          title="Delete application"
                        >
                          <Trash2 size={16} />
                        </Button>

                        {application.jobLink && (
                          <a
                            href={application.jobLink}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 text-slate-500 hover:text-violet-600"
                            title="Open job link"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default ApplicationTable;
