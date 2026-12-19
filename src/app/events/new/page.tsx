// Yeni etkinlik oluşturma sayfası.
import { BackLink } from "@/components/BackLink";
import { EventForm } from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <div className="narrow">
      <BackLink />
      <div className="page-header">
        <h1>Yeni etkinlik</h1>
        <p className="muted">
          Etkinlik oluşturulduktan sonra katılımcı kaydı almaya
          başlayabilirsiniz.
        </p>
      </div>
      <div className="card">
        <EventForm />
      </div>
    </div>
  );
}
