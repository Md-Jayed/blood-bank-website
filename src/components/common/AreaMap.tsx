import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export interface AreaMapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  subtitle: string;
  meta?: string;
  color?: string;
}

interface AreaMapProps {
  markers: AreaMapMarker[];
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  onMarkerClick?: (id: string) => void;
}

export const AreaMap: React.FC<AreaMapProps> = ({
  markers,
  center = [23.8103, 90.4125],
  zoom = 7,
  heightClass = 'h-[420px]',
  onMarkerClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 16,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    markers.forEach((m) => {
      const circle = L.circleMarker([m.lat, m.lng], {
        radius: 13,
        fillColor: m.color || '#D62828',
        color: '#FFFFFF',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.78,
      });

      const popupContent = `
        <div style="font-family: 'Hind Siliguri', sans-serif; min-width: 170px;">
          <div style="font-weight: 700; color: #102344; font-size: 14px; margin-bottom: 2px;">${m.title}</div>
          <div style="color: #475569; font-size: 12px;">${m.subtitle}</div>
          ${m.meta ? `<div style="color: #D62828; font-weight: 600; font-size: 12px; margin-top: 4px;">${m.meta}</div>` : ''}
        </div>
      `;
      circle.bindPopup(popupContent);

      if (onMarkerClick) {
        circle.on('click', () => onMarkerClick(m.id));
      }

      circle.addTo(group);
    });

    if (markers.length === 1) {
      map.setView([markers[0].lat, markers[0].lng], 12);
    } else if (markers.length > 1) {
      const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng]));
      map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
    } else {
      map.setView(center, zoom);
    }
  }, [markers, onMarkerClick]);

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
      <div ref={containerRef} className={`w-full ${heightClass}`} />
      <div className="px-4 py-2.5 bg-white border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
        <span>গোপনীয়তা সুরক্ষায় কেবল আনুমানিক এলাকা দেখানো হয়েছে — কোনো ব্যক্তির সঠিক বাসার ঠিকানা প্রদর্শিত হয় না।</span>
        <span className="font-mono text-[11px] text-slate-400">OpenStreetMap / Leaflet</span>
      </div>
    </div>
  );
};
