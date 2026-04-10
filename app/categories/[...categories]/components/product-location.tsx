"use client";

import { MapPin } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import ReportUserDialog from "./product-report";
import Image from "next/image";
import map from "@/public/map.png";
import NavigateButton from "@/components/navigation";

// Set Mapbox token
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

interface ProductLocationProps {
  location: {
    coordinates: [number, number]; // [longitude, latitude]
    address?: string;
  };
  userId: string;
}

const ProductLocation = ({ location, userId }: ProductLocationProps) => {
  const [showMap, setShowMap] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  useEffect(() => {
    if (!showMap || !mapContainerRef.current || !location?.coordinates) return;

    // Destroy previous map if it exists
    if (mapRef.current) {
      mapRef.current.remove();
    }

    // Initialize map
    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: location.coordinates, // [lng, lat]
      zoom: 14,
    });

    // Add marker at location
    new mapboxgl.Marker({ color: "#FF9800" })
      .setLngLat(location.coordinates)
      .addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [showMap, location]);

  return (
    <div className="relative">
      <div className="space-y-3 border-b border-[#E9E9E9] pb-gutter-spacious">
        <div className="flex items-center gap-0">
          <h2 className="font-sf-pro text-xl font-bold tracking-wider">
            Location
          </h2>
          <NavigateButton
            latitude={location.coordinates[1]}
            longitude={location.coordinates[0]}
          />
        </div>

        {!location.address?.includes("undefined") && (
          <p className="flex items-center text-h2 gap-space-1 text-[#505050]">
            <MapPin size={15} />
            {location?.address || "Al Khalidiyah, Abu Dhabi, UAE"}
          </p>
        )}

        {!showMap ? (
          <button
            onClick={() => setShowMap(true)}
            className="w-full h-[320px] relative rounded-md overflow-hidden group cursor-pointer"
          >
            <Image
              src={map}
              alt="map"
              className="object-cover w-full h-full transition duration-300 blur-sm"
            />

            <span className="absolute inset-0 flex items-center justify-center bg-opacity-40 transition duration-300">
              <span className="flex items-center text-h2 text-primary font-semibold gap-2 bg-white px-4 py-2 rounded-full shadow-4xl hover:bg-white/70">
                <MapPin size={20} />
                Load Map
              </span>
            </span>
          </button>
        ) : (
          <div
            ref={mapContainerRef}
            className="w-full h-[320px] rounded-md overflow-hidden"
          />
        )}
      </div>

      <p className="text-right font-normal text-h2 text-[#6F6F6F] my-space-2">
        Facing an issue? <ReportUserDialog userId={userId} />
      </p>
    </div>
  );
};

export default ProductLocation;
