"use client";

import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { DateSelectArg, EventClickArg, ViewApi } from "@fullcalendar/core";
import { supabaseBrowserClient } from "@/lib/supabaseClient";

type Appointment = {
  id: string;
  title: string;
  start: string;
  end: string | null;
  client_phone?: string | null;
};

type ShopCalendarProps = {
  onEventClick?: (appointment: Appointment) => void;
};

export function ShopCalendar({ onEventClick }: ShopCalendarProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [viewType, setViewType] = useState<string>("timeGridWeek");
  const [whatsAppLinks, setWhatsAppLinks] = useState<string[]>([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const supabase = supabaseBrowserClient();

      const {
        data: { user }
      } = await supabase.auth.getUser();

      if (!user) {
        return;
      }

      const shopId =
        // Adjust this path to however you store the shop relation in auth.
        // For example: user.user_metadata.shop_id
        (user.user_metadata as { shop_id?: string })?.shop_id;

      if (!shopId) {
        return;
      }

      const { data, error } = await supabase
        .from("appointments")
        .select("id, title, start_time, end_time, client_phone")
        .eq("shop_id", shopId)
        .order("start_time", { ascending: true });

      if (error) {
        // eslint-disable-next-line no-console
        console.error(error);
        return;
      }

      const mapped =
        data?.map((row: any) => ({
          id: row.id,
          title: row.title ?? "Appointment",
          start: row.start_time,
          end: row.end_time,
          client_phone: row.client_phone
        })) ?? [];

      setAppointments(mapped);
    };

    fetchAppointments();
  }, []);

  const events = useMemo(
    () =>
      appointments.map((appt) => ({
        id: appt.id,
        title: appt.title,
        start: appt.start,
        end: appt.end ?? undefined,
        extendedProps: {
          client_phone: appt.client_phone
        }
      })),
    [appointments]
  );

  const generateWhatsAppLinksForDay = (view: ViewApi) => {
    const start = view.currentStart;
    const end = view.currentEnd;

    const todaysAppointments = appointments.filter((appt) => {
      const startDate = new Date(appt.start);
      return startDate >= start && startDate < end;
    });

    const links = todaysAppointments
      .filter((appt) => appt.client_phone)
      .map((appt) => {
        const phone = (appt.client_phone ?? "").replace(/\D/g, "");
        const message = encodeURIComponent(
          `Hi! This is a reminder of your barber appointment today: ${appt.title}.`
        );
        return `https://wa.me/${phone}?text=${message}`;
      });

    setWhatsAppLinks(links);
  };

  const handleEventClick = (arg: EventClickArg) => {
    const appointment = appointments.find((a) => a.id === arg.event.id);
    if (appointment && onEventClick) {
      onEventClick(appointment);
    }
  };

  const handleViewDidMount = (view: ViewApi) => {
    setViewType(view.type);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Appointments</h2>

        {viewType === "timeGridDay" && (
          <button
            type="button"
            className="btn-outline text-xs"
            onClick={() => {
              const calendarEl = document.querySelector(
                ".fc-view-harness"
              ) as HTMLElement | null;
              const api = (calendarEl as any)?._fullCalendar?.getApi?.() as
                | ViewApi
                | undefined;
              if (api) {
                generateWhatsAppLinksForDay(api);
              }
            }}
          >
            Send WhatsApp reminders for today
          </button>
        )}
      </div>

      <div className="card">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay"
          }}
          height="auto"
          selectable={false}
          events={events}
          eventClick={handleEventClick}
          datesSet={(arg) => handleViewDidMount(arg.view)}
        />
      </div>

      {viewType === "timeGridDay" && whatsAppLinks.length > 0 && (
        <div className="card space-y-2">
          <h3 className="text-sm font-medium text-slate-900">
            WhatsApp reminder links for today
          </h3>
          <ul className="space-y-1 text-xs text-slate-600">
            {whatsAppLinks.map((link) => (
              <li key={link}>
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 underline underline-offset-4"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

