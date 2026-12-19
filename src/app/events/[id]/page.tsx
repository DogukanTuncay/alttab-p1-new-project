// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import { BackLink } from "@/components/BackLink";
import { CapacityBadge } from "@/components/CapacityBadge";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { getCapacityStatus } from "@/lib/capacity";
import { formatDate } from "@/lib/format";
import { getEventDetail } from "@/lib/services";

interface Props {
  params: Promise<{ id: string }>;
}

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const detail = getEventDetail(Number(id));
  if (!detail.ok) notFound();

  const { event, registrations, summary } = detail.value;
  const status = getCapacityStatus(summary.registered, event.capacity);

  return (
    <>
      <BackLink />
      <div className="page-header">
        <div className="title-row">
          <h1>{event.title}</h1>
          <CapacityBadge state={status.state} />
        </div>
        <ul className="event-meta">
          <li>
            <svg {...ICON_PROPS}>
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            {formatDate(event.date)}
          </li>
          <li>
            <svg {...ICON_PROPS}>
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {event.location}
          </li>
          <li>
            <svg {...ICON_PROPS}>
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Kontenjan: {event.capacity}
          </li>
        </ul>
        {event.description !== "" && (
          <p className="event-description">{event.description}</p>
        )}
      </div>
      <SummaryCard summary={summary} />

      <div className="detail-layout">
        <section className="detail-register" aria-labelledby="kayit-baslik">
          <h2 id="kayit-baslik">Katılımcı kaydı</h2>
          {summary.available > 0 ? (
            <div className="card">
              <RegistrationForm eventId={event.id} />
            </div>
          ) : (
            <p className="notice">
              Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor.
            </p>
          )}
        </section>

        <section
          className="detail-attendees"
          aria-labelledby="katilimci-baslik"
        >
          <h2 id="katilimci-baslik">Katılımcılar</h2>
          <AttendeeList registrations={registrations} />
        </section>
      </div>
    </>
  );
}
