/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import MapboxDraw from "@mapbox/mapbox-gl-draw";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";

interface MapboxPolygonInputProps {
  location: {
    country?: string;
    emirate?: string;
    city?: string;
    area?: string;
    zipCode?: string;
    address?: string;
  };
  minutes?: number; // Isochrone minutes (default: 10)
  profile?: string; // driving, walking, cycling
  onPolygonChange?: (data: {
    coordinates: [number, number] | null;
    zipCode?: string;
    address?: string;
  }) => void;
}

const MapboxPolygonInput = ({
  location,
  minutes = 10,
  profile = "driving",
  onPolygonChange,
}: MapboxPolygonInputProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const drawRef = useRef<MapboxDraw | null>(null);
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const mapboxgl_accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const [isLoading, setIsLoading] = useState(false);
  const [coordinates, setCoordinates] = useState<[number, number]>([
    55.27, 25.2,
  ]);

  const getAddressFromCoordinates = async (lngLat: [number, number]) => {
    try {
      const response = await fetch(
        `https://api.mapbox.com/search/geocode/v6/reverse?longitude=${lngLat[0]}&latitude=${lngLat[1]}&access_token=${mapboxgl_accessToken}`
      );

      const data = await response.json();

      if (data && data.features && data.features.length > 0) {
        const place = data.features[0];

        const address =
          place.properties.full_address ||
          place.properties.address ||
          place.properties.name ||
          "";
        const zipCode = place.properties.postcode || "";

        return {
          address,
          zipCode,
        };
      }

      return { address: "", zipCode: "" };
    } catch (error) {
      console.error("Reverse geocoding error:", error);
      return { address: "", zipCode: "" };
    }
  };

  // Get coordinates from location using Mapbox Geocoding API
  const getCoordinatesFromLocation = async (loc: typeof location) => {
    // Format the location query string
    const query = [loc.area, loc.city, loc.emirate, loc.country]
      .filter(Boolean)
      .join(", ");

    if (!query) return [55.27, 25.2]; // Default to UAE

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          query
        )}.json?access_token=${mapboxgl_accessToken}`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        // Return [longitude, latitude]
        return data.features[0].center as [number, number];
      }
      return [55.27, 25.2] as [number, number]; // Default to UAE if no results
    } catch (error) {
      console.error("Geocoding error:", error);
      return [55.27, 25.2] as [number, number]; // Default to UAE on error
    }
  };

  // Get isochrone polygon from Mapbox API
  const getIsochronePolygon = async (
    coords: [number, number],
    mins: number,
    travelProfile: string
  ) => {
    setIsLoading(true);

    try {
      const [lng, lat] = coords;
      const response = await fetch(
        `https://api.mapbox.com/isochrone/v1/mapbox/${travelProfile}/${lng},${lat}?contours_minutes=${mins}&polygons=true&denoise=1&access_token=${mapboxgl_accessToken}`
      );

      const data = await response.json();

      if (data.features && data.features.length > 0) {
        // Get the polygon coordinates
        const polygonCoordinates = data.features[0].geometry.coordinates[0];
        return polygonCoordinates;
      }

      return null;
    } catch (error) {
      console.error("Error fetching isochrone:", error);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  // Update the polygon and marker
  const updateMarkerAndPolygon = async (lngLat: [number, number]) => {
    if (!mapRef.current || !drawRef.current) return;

    setCoordinates(lngLat);

    if (markerRef.current) {
      markerRef.current.setLngLat(lngLat);
    } else {
      const marker = new mapboxgl.Marker({
        draggable: true,
        color: "#F84C4C",
      })
        .setLngLat(lngLat)
        .addTo(mapRef.current);

      marker.on("dragend", () => {
        const newLngLat = marker.getLngLat();
        updateMarkerAndPolygon([newLngLat.lng, newLngLat.lat]);
      });

      markerRef.current = marker;
    }

    const polygonCoordinates = await getIsochronePolygon(
      lngLat,
      minutes,
      profile
    );

    if (polygonCoordinates) {
      drawRef.current.deleteAll();
      drawRef.current.add({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Polygon",
          coordinates: [polygonCoordinates],
        },
      });

      // ✅ Get address data from coordinates
      const addressData = await getAddressFromCoordinates(lngLat);

      // ✅ Send coordinates, address, and zipCode to parent
      onPolygonChange?.({
        coordinates: lngLat,
        zipCode: addressData.zipCode,
        address: addressData.address,
      });
    }
  };

  // Initialize map when component mounts
  useEffect(() => {
    if (!mapContainerRef.current) return;

    // If accessToken is not set, provide helpful error
    if (!mapboxgl_accessToken) {
      console.error(
        "Mapbox access token is not set. Please check your environment variables."
      );
      return;
    }

    // Get initial center based on location
    getCoordinatesFromLocation(location).then((coords) => {
      setCoordinates(coords as [number, number]);

      // Initialize map
      const map = new mapboxgl.Map({
        accessToken: mapboxgl_accessToken,
        container: mapContainerRef.current as any,
        style: "mapbox://styles/mapbox/streets-v12",
        center: coords as [number, number],
        zoom: 11,
      });

      mapRef.current = map;

      // Add navigation controls
      map.addControl(new mapboxgl.NavigationControl(), "top-right");

      // Initialize draw tools
      const draw = new MapboxDraw({
        displayControlsDefault: false,
        // Only show polygon drawing tools (no direct editing since it's API-generated)
        controls: {
          trash: true,
        },
      });

      map.addControl(draw);
      drawRef.current = draw;

      // Setup map click handler
      map.on("click", (e) => {
        const lngLat: [number, number] = [e.lngLat.lng, e.lngLat.lat];
        updateMarkerAndPolygon(lngLat);
      });

      map.on("draw.delete", () => {
        if (markerRef.current) {
          markerRef.current.remove();
          markerRef.current = null;
        }
        onPolygonChange?.({
          coordinates: null,
          zipCode: location.zipCode,
          address: location.address,
        });
      });

      // Setup initial marker and polygon once map is loaded
      map.on("load", () => {
        updateMarkerAndPolygon(coords as [number, number]);
      });

      // Cleanup function
      return () => {
        if (markerRef.current) {
          markerRef.current.remove();
        }
        map.remove();
        mapRef.current = null;
      };
    });
  }, []);

  // Update when isochrone parameters change
  useEffect(() => {
    if (coordinates) {
      updateMarkerAndPolygon(coordinates as [number, number]);
    }
  }, [minutes, profile]);

  // Update map when location changes
  useEffect(() => {
    if (!mapRef.current) return;

    getCoordinatesFromLocation(location).then((coords) => {
      // Fly to the new location
      mapRef.current?.flyTo({
        center: coords as [number, number],
        zoom: 11,
        essential: true,
      });

      // Update marker and polygon for the new location
      updateMarkerAndPolygon(coords as [number, number]);
    });
  }, [location.city, location.country, location.emirate, location.area]);

  return (
    <div className="relative">
      {/* //   <div
      //     onClick={() => setShowMap(true)}
      //     className="h-[400px] w-full rounded-lg overflow-hidden border cursor-pointer relative"
      //   >
      //     <Image
      //       src={dummy_map}
      //       alt="Click to render map"
      //       layout="fill"
      //       objectFit="cover"
      //     />
      //     <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40">
      //       <Button>Render Map</Button>
      //     </div>
      //   </div> */}
      <div
        ref={mapContainerRef}
        className="h-[400px] w-full rounded-lg overflow-hidden border"
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70">
          <div className="text-gray-700">Generating area polygon...</div>
        </div>
      )}
      <div className="mt-2 p-2 bg-gray-50 rounded text-sm text-gray-600">
        Click anywhere on the map to place a marker and generate an area
        polygon. Drag the marker to adjust the polygon.
      </div>
    </div>
  );
};

export default React.memo(MapboxPolygonInput);
