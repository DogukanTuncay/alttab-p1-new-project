// Var olmayan sayfa ve etkinliklerde gösterilir.
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="narrow">
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p className="muted">
        Bağlantı yanlış olabilir ya da etkinlik artık mevcut değil.
      </p>
      <Link href="/" className="button">
        Etkinliklere dön
      </Link>
    </div>
  );
}
