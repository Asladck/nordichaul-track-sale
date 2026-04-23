import { trucks } from "@/data/trucks";
import { notFound } from "next/navigation";
import TruckDetailClient from "./TruckDetailClient";
import type { Metadata } from "next";

interface Props {
  params: { id: string };
}

export function generateStaticParams() {
  return trucks.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const truck = trucks.find((t) => t.id === params.id);
  if (!truck) return {};
  return {
    title: `${truck.name} — ${truck.tagline}`,
    description: truck.description,
  };
}

export default function TruckDetailPage({ params }: Props) {
  const truck = trucks.find((t) => t.id === params.id);
  if (!truck) notFound();
  return <TruckDetailClient truck={truck} />;
}
