// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import { CapacityBadge } from "@/components/CapacityBadge";
import { getCapacityStatus } from "@/lib/capacity";
import { formatDate } from "@/lib/format";
import { listEvents } from "@/lib/services";

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <div className="page-header page-header-row">
        <h1>Etkinlikler</h1>
        {events.length > 0 && <p className="muted">{events.length} etkinlik</p>}
      </div>
      {events.length === 0 ? (
        <div className="card empty-state">
          <p>Henüz etkinlik yok.</p>
          <Link href="/events/new" className="button">
            Yeni etkinlik
          </Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="event-table">
            <thead>
              <tr>
                <th>Başlık</th>
                <th>Tarih</th>
                <th>Yer</th>
                <th>Doluluk</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => {
                const status = getCapacityStatus(
                  event.registeredCount,
                  event.capacity,
                );
                return (
                  <tr key={event.id}>
                    <td className="event-title">
                      <Link href={`/events/${event.id}`}>{event.title}</Link>
                    </td>
                    <td data-label="Tarih">{formatDate(event.date)}</td>
                    <td data-label="Yer">{event.location}</td>
                    <td data-label="Doluluk">
                      <div>
                        <div className="capacity">
                          <span className="capacity-count">
                            {event.registeredCount} / {event.capacity}
                          </span>
                          <CapacityBadge state={status.state} />
                        </div>
                        <div
                          className={`capacity-bar capacity-bar-${status.state}`}
                          aria-hidden="true"
                        >
                          <span style={{ width: `${status.percent}%` }} />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
