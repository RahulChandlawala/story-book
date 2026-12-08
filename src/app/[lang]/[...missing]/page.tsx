import { notFound } from "next/navigation";

/** Any address that matches no page. The proxy sends unknown paths here, so they answer with a 404. */
export default function Missing() {
  notFound();
}

export function generateStaticParams() {
  return [{ missing: ["missing"] }];
}
