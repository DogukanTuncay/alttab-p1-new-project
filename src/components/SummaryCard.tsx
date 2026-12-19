// Etkinliğin kayıtlı, check-in yapan ve boş kontenjan sayılarını gösterir.
import type { EventSummary } from "@/lib/types";

export function SummaryCard({ summary }: { summary: EventSummary }) {
  return (
    <dl className="summary-grid">
      <div className="card summary-item">
        <dt>Kayıtlı</dt>
        <dd>{summary.registered}</dd>
      </div>
      <div className="card summary-item">
        <dt>Check-in yapan</dt>
        <dd>{summary.checkedIn}</dd>
      </div>
      <div className="card summary-item">
        <dt>Boş kontenjan</dt>
        <dd>{summary.available}</dd>
      </div>
    </dl>
  );
}
