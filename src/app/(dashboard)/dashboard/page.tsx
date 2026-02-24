"use client";

import { useState } from "react";
import { ShopCalendar } from "@/components/calendar/ShopCalendar";

type Appointment = {
  id: string;
  title: string;
  start: string;
  end: string | null;
  client_phone?: string | null;
};

export default function DashboardPage() {
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Calendar</h1>
          <p className="mt-1 text-sm text-slate-500">
            View and manage your shop&apos;s appointments.
          </p>
        </div>
      </header>

      <ShopCalendar onEventClick={(appt) => setSelectedAppointment(appt)} />

      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900">
              Edit appointment
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Basic modal placeholder for editing or cancelling an appointment.
              Wire this up to Supabase mutations as needed.
            </p>
            <div className="mt-4 space-y-1 text-sm text-slate-700">
              <p className="font-medium">{selectedAppointment.title}</p>
              <p>
                Start:{" "}
                {new Date(selectedAppointment.start).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short"
                })}
              </p>
              {selectedAppointment.end && (
                <p>
                  End:{" "}
                  {new Date(selectedAppointment.end).toLocaleString(undefined, {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })}
                </p>
              )}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                className="btn-outline text-xs"
                onClick={() => setSelectedAppointment(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-outline text-xs text-red-600"
              >
                Cancel appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

