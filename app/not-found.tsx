import { UiData as copy } from "@/types/template.type";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="qt-not-found">
      <div className="qt-container">
        <p className="qt-not-found-code" aria-hidden="true">{copy.notFound.statusCode}</p>
        <h1>{copy.labels.notFound}<span className="qt-dot">.</span></h1>
        <p>{copy.notFound.description}</p>
        <Link className="qt-btn" href={copy.links.home}>{copy.notFound.backToHome}</Link>
      </div>
    </section>
  );
}
