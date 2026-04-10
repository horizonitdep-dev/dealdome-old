"use client";
import React, { useEffect, forwardRef, useState, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import Image from "next/image";
import mapImg from "@/public/map.png";

interface MapLocationInputProps {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  isInvalid?: boolean;
}

const DEFAULT_LOCATION: [number, number] = [54.366669, 24.466667];

const MapLocationInput = forwardRef<HTMLDivElement, MapLocationInputProps>(
  ({ value = DEFAULT_LOCATION, onChange, isInvalid = false }, ref) => {
    const locationData = {
      country: "United Arab Emirates",
      state: "Abu Dhabi",
      city: "Abu Dhabi",
      area: "Al Reem Island",
    };
    const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    const [isMapActive, setIsMapActive] = useState(false);
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const marker = useRef<mapboxgl.Marker | null>(null);
    const geocodingComplete = useRef(false);
    const initialValueRef = useRef(value || DEFAULT_LOCATION);

    useEffect(() => {
      if (
        !isMapActive ||
        !mapContainer.current ||
        !mapboxToken ||
        !locationData
      ) {
        return;
      }

      if (map.current && geocodingComplete.current) {
        return;
      }

      const initializeMap = async () => {
        if (!initialValueRef.current) return;
        mapboxgl.accessToken = mapboxToken;

        map.current = new mapboxgl.Map({
          container: mapContainer.current!,
          style: "mapbox://styles/mapbox/streets-v12",
          center: initialValueRef.current,
          zoom: 13,
        });

        // Add initial marker
        marker.current = new mapboxgl.Marker({
          draggable: true,
          color: "#003cf0",
        })
          .setLngLat([54.366669, 24.466667])
          .addTo(map.current);

        // Handle geocoding and polygon
        const { area, city, state, country } = locationData;
        // Modified geocoding request and polygon handling
        try {
          const query = encodeURIComponent(
            `${area}, ${city}, ${state}, ${country}`
          );
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${query}.json?access_token=${mapboxToken}&limit=1&types=region,district,place`
          );
          const data = await response.json();

          if (data?.features?.length) {
            const feature = data.features[0];
            const center = feature.center;
            const locationCoordinates: [number, number] = [
              center[0],
              center[1],
            ];

            map.current.setCenter(locationCoordinates);
            marker.current?.setLngLat(locationCoordinates);

            // Handle both polygon and point cases
            const geometry = feature.geometry;

            const addBoundaryLayer = () => {
              if (!map.current) return;

              // Cleanup existing layers
              ["polygon-layer", "polygon-outline"].forEach((layer) => {
                if (map.current?.getLayer(layer))
                  map.current?.removeLayer(layer);
              });
              if (map.current.getSource("polygon-source")) {
                map.current.removeSource("polygon-source");
              }

              // Create GeoJSON data based on available information
              let geoData: GeoJSON.Feature;

              if (
                geometry.type === "Polygon" ||
                geometry.type === "MultiPolygon"
              ) {
                // Use actual polygon from geometry
                geoData = {
                  type: "Feature",
                  geometry: geometry,
                  properties: {},
                };
              } else if (feature.bbox) {
                // Create a polygon from bounding box as fallback
                const [minLon, minLat, maxLon, maxLat] = feature.bbox;
                geoData = {
                  type: "Feature",
                  geometry: {
                    type: "Polygon",
                    coordinates: [
                      [
                        [minLon, minLat],
                        [maxLon, minLat],
                        [maxLon, maxLat],
                        [minLon, maxLat],
                        [minLon, minLat],
                        [minLon, minLat],
                        [minLon, minLat],
                      ],
                    ],
                  },
                  properties: {},
                };
              } else {
                console.warn("No boundary data available");
                return;
              }

              // Add source and layers
              map.current.addSource("polygon-source", {
                type: "geojson",
                data: geoData,
              });

              map.current.addLayer({
                id: "polygon-layer",
                type: "fill",
                source: "polygon-source",
                paint: {
                  "fill-color": "#0080ff",
                  "fill-opacity": 0.2,
                },
              });

              map.current.addLayer({
                id: "polygon-outline",
                type: "line",
                source: "polygon-source",
                paint: {
                  "line-color": "#0000FF",
                  "line-width": 1,
                },
              });
            };

            if (map.current.isStyleLoaded()) {
              addBoundaryLayer();
            } else {
              map.current.once("load", addBoundaryLayer);
            }

            onChange(locationCoordinates);
            geocodingComplete.current = true;
          }
        } catch (error) {
          console.error("Error fetching location coordinates:", error);
        }

        // Marker drag handler
        marker.current?.on("dragend", () => {
          const lngLat = marker.current?.getLngLat();
          if (lngLat) onChange([lngLat.lng, lngLat.lat]);
        });
      };

      initializeMap();

      return () => {
        if (map.current) {
          ["polygon-layer", "polygon-outline"].forEach((layer) => {
            if (map.current?.getLayer(layer)) map.current?.removeLayer(layer);
          });
          if (map.current.getSource("polygon-source")) {
            map.current.removeSource("polygon-source");
          }
          map.current.remove();
        }
        geocodingComplete.current = false;
      };
    }, [isMapActive, mapboxToken, locationData]);
    return (
      <div className="max-h-[250px] w-full" ref={ref}>
        {isMapActive && (
          <p className="font-semibold my-2">Select your preferred location</p>
        )}
        {isMapActive ? (
          <div
            ref={mapContainer}
            className="w-full h-[250px] rounded-lg overflow-hidden"
          />
        ) : (
          <div className="relative w-full h-[250px] overflow-hidden rounded-lg group/item">
            <Label
              htmlFor="loadMap"
              className={cn(
                "flex flex-col  items-center justify-center rounded-lg  ",
                isInvalid && "border-destructive"
              )}
            >
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden group-hover/item:block">
                <span className="bg-primary-30 size-10 rounded-full flex justify-center mx-auto items-center">
                  <MapPin className="text-primary" />
                </span>
                <h1 className="text-lg font-inter font-semibold text-white ">
                  Click to load the map
                </h1>
              </div>
              <Button
                id="loadMap"
                onClick={() => setIsMapActive(true)}
                className="sr-only"
              >
                Active map
              </Button>
              <Image
                src={mapImg}
                alt="map"
                className="object-cover group/edit brightness-100 group-hover/item:brightness-75 cursor-pointer transition-all duration-300 ease-in-out"
              />
            </Label>
          </div>
        )}
      </div>
    );
  }
);

MapLocationInput.displayName = "MapLocationInput";
export default React.memo(MapLocationInput);
