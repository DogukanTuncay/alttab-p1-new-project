// Katılımcı tablosu: her satırda check-in ve iptal butonları veya check-in saati bulunur.
import { cancelRegistrationAction, checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return <p className="card muted">Henüz kayıtlı katılımcı yok.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="attendee-table">
        <thead>
          <tr>
            <th>Ad soyad</th>
            <th>E-posta</th>
            <th>Check-in</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => (
            <tr key={registration.id}>
              <td className="attendee-name">{registration.fullName}</td>
              <td className="attendee-email">{registration.email}</td>
              <td>
                <CheckInCell registration={registration} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) {
    return (
      <span className="badge badge-success">
        Check-in {formatTime(checkedInAt)}
      </span>
    );
  }

  return (
    <div className="row-actions">
      <form action={checkInAction.bind(null, eventId, id)}>
        <button className="button">Check-in yap</button>
      </form>
      <form action={cancelRegistrationAction.bind(null, eventId, id)}>
        <button className="button button-danger">İptal et</button>
      </form>
    </div>
  );
}
