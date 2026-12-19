
import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const getInitialForm = () => ({
  company: "",
  role: "",
  location: "",
  applicationDate: new Date().toISOString().split("T")[0],
  status: "Applied",
  jobLink: "",
  description: "",
});

function ApplicationForm({
  open,
  onClose,
  onSuccess,
  application = null,
}) {
  const [form, setForm] = useState(getInitialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (application) {
      setForm({
        company: application.company || "",
        role: application.role || "",
        location:
          application.location === "Not specified"
            ? ""
            : application.location || "",
        applicationDate: application.applicationDate
          ? new Date(application.applicationDate)
              .toISOString()
              .split("T")[0]
          : getInitialForm().applicationDate,
        status: application.status || "Applied",
        jobLink: application.jobLink || "",
        description: application.description || "",
      });
    } else {
      setForm(getInitialForm());
    }

    setError("");
  }, [application, open]);

  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      const payload = {
        ...form,
        location: form.location.trim() || "Not specified",
      };

      if (application?._id) {
        await API.put(
          `/applications/${application._id}`,
          payload
        );
      } else {
        await API.post("/applications", payload);
      }

      onSuccess?.();
      onClose();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save application. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => !isOpen && onClose()}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>
            {application ? "Edit Application" : "Add New Application"}
          </DialogTitle>

          <DialogDescription>
            {application
              ? "Update your job application details."
              : "Enter the details of the job you applied for."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company">Company Name *</Label>
            <Input
              id="company"
              value={form.company}
              onChange={(e) =>
                handleChange("company", e.target.value)
              }
              required
              maxLength={120}
              placeholder="e.g. Google"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Job Role *</Label>
            <Input
              id="role"
              value={form.role}
              onChange={(e) =>
                handleChange("role", e.target.value)
              }
              required
              maxLength={120}
              placeholder="e.g. Software Engineer"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={form.location}
                onChange={(e) =>
                  handleChange("location", e.target.value)
                }
                maxLength={120}
                placeholder="e.g. Pune"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="applicationDate">
                Application Date
              </Label>
              <Input
                id="applicationDate"
                type="date"
                value={form.applicationDate}
                onChange={(e) =>
                  handleChange("applicationDate", e.target.value)
                }
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select
              value={form.status}
              onValueChange={(value) =>
                handleChange("status", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Applied">Applied</SelectItem>
                <SelectItem value="Interview">Interview</SelectItem>
                <SelectItem value="Offer Received">
                  Offer Received
                </SelectItem>
                <SelectItem value="Selected">Selected</SelectItem>
                <SelectItem value="Rejected">Rejected</SelectItem>
                <SelectItem value="Joined">Joined</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobLink">Job Link</Label>
            <Input
              id="jobLink"
              type="url"
              value={form.jobLink}
              onChange={(e) =>
                handleChange("jobLink", e.target.value)
              }
              placeholder="https://example.com/job"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">
              Description / Notes
            </Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) =>
                handleChange("description", e.target.value)
              }
              placeholder="Add interview notes or other details..."
              maxLength={5000}
              rows={3}
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={loading}>
              {loading
                ? "Saving..."
                : application
                  ? "Update Application"
                  : "Save Application"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ApplicationForm;
