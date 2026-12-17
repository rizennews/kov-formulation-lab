"use client";

import { useState } from "react";
import { MapPin, Phone } from "lucide-react";

type Distributor = {
  name: string;
  location: string;
  phone: string;
  lat: number;
  lon: number;
};

const distributors: Distributor[] = [
  { name: "Life Pharmacy", location: "Airport Branch", phone: "", lat: 5.6052, lon: -0.1719 },
  { name: "Jotaf Pharmacy", location: "Sakumono Village", phone: "", lat: 5.6215, lon: -0.0565 },
  { name: "Eunice Oklu Chemical Shop", location: "Sakumono Village", phone: "", lat: 5.623, lon: -0.0545 },
  { name: "Wellington", location: "Suhum", phone: "020 690 0823", lat: 6.0409, lon: -0.45 },
  { name: "Danpong Healthcare Pharmacy", location: "Spintex Batsona", phone: "", lat: 5.632, lon: -0.09 },
  { name: "Express Life Supermarket", location: "A&C Corner Mall", phone: "", lat: 5.6318, lon: -0.1275 },
  { name: "Stephen", location: "Bono-Ahafo", phone: "054 189 3748", lat: 7.3349, lon: -2.3123 },
];

function mapSrc(lat: number, lon: number) {
  const delta = 0.08;
  const bbox = `${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}

export default function DistributorsMap() {
  const [active, setActive] = useState<Distributor>(distributors[0]);

  return (
    <section className="border-t border-mist bg-background">
      <div className="page py-16 md:py-24">
        <div className="mb-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-olive uppercase">Distributors</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05]">Find KOV near you</h2>
          <p className="mt-4 text-muted-foreground">
            Our products are available through selected pharmacies and stockists across Ghana.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr] lg:items-stretch">
          <div className="overflow-hidden border border-mist bg-card">
            <div className="border-b border-mist px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-medium">{active.name}</p>
                <p className="text-sm text-muted-foreground">{active.location}</p>
              </div>
              <a
                href={`https://www.openstreetmap.org/?mlat=${active.lat}&mlon=${active.lon}#map=13/${active.lat}/${active.lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-link"
              >
                Open map
              </a>
            </div>
            <div className="relative min-h-[420px] h-full">
              <iframe
                key={`${active.lat}-${active.lon}`}
                title={`Map showing ${active.name}`}
                src={mapSrc(active.lat, active.lon)}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="grid gap-3">
            {distributors.map((d) => {
              const selected = active.name === d.name && active.location === d.location;
              return (
                <button
                  key={`${d.name}-${d.location}`}
                  type="button"
                  onClick={() => setActive(d)}
                  className={`border p-4 text-left transition-colors sm:p-5 ${selected ? "border-ink bg-taupe/40" : "border-mist bg-background hover:border-olive"}`}
                  aria-pressed={selected}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ${selected ? "bg-ink text-sand" : "bg-taupe/70 text-ink"}`}>
                        <MapPin className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium leading-snug">{d.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{d.location}</p>
                        {d.phone && (
                          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="size-3.5" aria-hidden="true" />
                            <a href={`tel:${d.phone.replace(/\s+/g, "")}`} className="hover:text-foreground" onClick={(e) => e.stopPropagation()}>{d.phone}</a>
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="shrink-0 text-sm text-muted-foreground">{selected ? "Viewing" : "View"}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
