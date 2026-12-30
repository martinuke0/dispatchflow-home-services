"use client";

import { useState } from "react";

type Job = {
  id: string;
  customer: string;
  address: string;
  service: string;
  status: "scheduled" | "en_route" | "completed";
  tech: string;
};

const initialJobs: Job[] = [
  { id: "1", customer: "Johnson Residence", address: "123 Main St, New Brunswick NJ", service: "AC Repair - No Cool", status: "scheduled", tech: "Mike" },
  { id: "2", customer: "Smith Garage", address: "456 Oak Ave, Fort Lauderdale FL", service: "Garage Door Spring Replacement", status: "en_route", tech: "Sarah" },
];

export default function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);

  const updateStatus = (id: string, status: Job["status"]) => {
    setJobs(jobs.map(j => j.id === id ? { ...j, status } : j));
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Today's Jobs</h1>
      <div className="grid gap-4">
        {jobs.map(job => (
          <div key={job.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
            <div>
              <h3 className="font-semibold">{job.customer}</h3>
              <p className="text-sm text-gray-600">{job.service} • {job.address}</p>
              <p className="text-sm">Tech: {job.tech}</p>
            </div>
            <div className="flex gap-2">
              <span className={`px-3 py-1 rounded-full text-sm ${job.status === "completed" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"}`}>
                {job.status}
              </span>
              {job.status !== "completed" && (
                <button
                  onClick={() => updateStatus(job.id, job.status === "scheduled" ? "en_route" : "completed")}
                  className="bg-primary text-white px-3 py-1 rounded text-sm"
                >
                  Advance
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
