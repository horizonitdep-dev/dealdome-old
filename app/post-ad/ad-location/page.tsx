// "use client";
// import React, { useEffect, useState } from "react";
// import { MapPin, ChevronRight } from "lucide-react";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import useSWR from "swr";
// import { fetcher } from "@/helpers/swr";
// import { LocationSelect } from "../../../components/select-input";
// import { useRouter, useSearchParams } from "next/navigation";
// import { Skeleton } from "@/components/ui/skeleton";

// type ApiResponse = {
//   statusCode: number;
//   timestamp: string;
//   data: string[];
// };

// const Page = () => {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   // const { country, state, city, area } = useParams();
//   const [locationData, setLocationData] = useState<{
//     country: string;
//     state: string;
//     city: string;
//     area: string;
//   }>({
//     country: "",
//     state: "",
//     city: "",
//     area: "",
//   });

//   // State management
//   const [selectedCountry, setSelectedCountry] = useState<string>(
//     locationData?.country || ""
//   );
//   const [selectedEmirate, setSelectedEmirate] = useState<string>(
//     locationData.state || ""
//   );
//   const [selectedCity, setSelectedCity] = useState<string>(
//     locationData.city || ""
//   );
//   const [selectedArea, setSelectedArea] = useState<string>(
//     locationData.area || ""
//   );

//   useEffect(() => {
//     if (!locationData) return;
//     setSelectedCountry(locationData.country || "");
//     setSelectedEmirate(locationData.state || "");
//     setSelectedCity(locationData.city || "");
//     setSelectedArea(locationData.area || "");
//   }, [locationData]);

//   // Data fetching with proper query parameters
//   const { data: countriesRes, isLoading: countryResLoading } =
//     useSWR<ApiResponse>(
//       `${process.env.NEXT_PUBLIC_BACKEND_URL}/location/countries`,
//       fetcher
//     );

//   const { data: emiratesRes, isLoading: emirateResLoading } =
//     useSWR<ApiResponse>(
//       selectedCountry
//         ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/location/emirates?country=${selectedCountry}`
//         : null,
//       fetcher
//     );

//   const { data: citiesRes, isLoading: cityResLoading } = useSWR<ApiResponse>(
//     selectedEmirate
//       ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/location/cities?emirate=${selectedEmirate}`
//       : null,
//     fetcher
//   );

//   const { data: areasRes, isLoading: areaResLoading } = useSWR<ApiResponse>(
//     selectedCity
//       ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/location/areas?city=${selectedCity}`
//       : null,
//     fetcher
//   );

//   // Handle selections
//   const handleCountryChange = (value: string) => {
//     setSelectedCountry(value);
//     setSelectedEmirate("");
//     setSelectedCity("");
//     setSelectedArea("");
//   };

//   const handleEmirateChange = (value: string) => {
//     setSelectedEmirate(value);
//     setSelectedCity("");
//     setSelectedArea("");
//   };

//   const handleCityChange = (value: string) => {
//     setSelectedCity(value);
//     setSelectedArea("");
//   };

//   const handleNext = () => {
//     // Copy existing params
//     const currentParams = new URLSearchParams(searchParams.toString());
//     setLocationData({
//       country: selectedCountry,
//       state: selectedEmirate,
//       city: selectedCity,
//       area: selectedArea,
//     });

//     // Add or update your new params
//     currentParams.set("country", selectedCountry);
//     currentParams.set("state", selectedEmirate);
//     currentParams.set("city", selectedCity);
//     currentParams.set("area", selectedArea);

//     // Navigate with new query string
//     router.push(`/post-ad/select-category?${currentParams.toString()}`);
//   };
//   const isNextEnabled =
//     selectedCountry && selectedEmirate && selectedCity && selectedArea;

//   return (
//     <div className="flex min-h-[calc(100vh-350px)] items-start justify-center p-4">
//       <div className="bg-white rounded-xl space-y-gutter-condensed shadow-xs max-w-md w-full p-6">
//         <div className="flex items-center">
//           <MapPin className="text-primary mr-2" size={24} />
//           <h1 className="text-2xl font-bold text-gray-800">
//             Select Ad Location
//           </h1>
//         </div>

//         <p className="text-secondary-30 text-h4 font-inter">
//           Please select your location to continue. We&apos;ll show you relevant
//           information based on your selection.
//         </p>

//         <div className="space-y-6">
//           {/* Country Selection */}

//           {}
//           <div className="flex flex-col w-full space-y-2">
//             <Label>Country</Label>
//             {countryResLoading ? (
//               <Skeleton className="h-11 w-full" />
//             ) : (
//               <LocationSelect
//                 options={countriesRes?.data || []}
//                 value={selectedCountry}
//                 onValueChange={handleCountryChange}
//                 placeholder="Select Country"
//                 loading={countryResLoading}
//               />
//             )}
//           </div>

//           {/* Emirate Selection */}
//           {selectedCountry && (
//             <div className="flex flex-col w-full space-y-2">
//               <Label>Emirate</Label>
//               {emirateResLoading ? (
//                 <Skeleton className="h-11 w-full" />
//               ) : (
//                 <LocationSelect
//                   options={emiratesRes?.data || []}
//                   value={selectedEmirate}
//                   onValueChange={handleEmirateChange}
//                   placeholder="Select Emirate"
//                   disabled={!selectedCountry}
//                   loading={emirateResLoading}
//                 />
//               )}
//             </div>
//           )}

//           {/* City Selection */}
//           {selectedEmirate && (
//             <div className="flex flex-col w-full space-y-2">
//               <Label>City</Label>
//               {cityResLoading ? (
//                 <Skeleton className="h-11 w-full" />
//               ) : (
//                 <LocationSelect
//                   options={citiesRes?.data || []}
//                   value={selectedCity}
//                   onValueChange={handleCityChange}
//                   placeholder="Select City"
//                   disabled={!selectedEmirate}
//                   loading={cityResLoading}
//                 />
//               )}
//             </div>
//           )}

//           {/* Area Selection */}
//           {selectedCity && (
//             <div className="flex flex-col w-full space-y-2">
//               <Label>Area</Label>
//               {areaResLoading ? (
//                 <Skeleton className="h-11 w-full" />
//               ) : (
//                 <LocationSelect
//                   loading={areaResLoading}
//                   options={areasRes?.data || []}
//                   value={selectedArea}
//                   onValueChange={setSelectedArea}
//                   placeholder="Select Area"
//                   disabled={!selectedCity}
//                 />
//               )}
//             </div>
//           )}
//         </div>

//         <Button
//           onClick={handleNext}
//           disabled={!isNextEnabled}
//           className="w-full mt-6"
//         >
//           <span className="font-medium">Next</span>
//           <ChevronRight className="ml-0" size={18} />
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default Page;

import React from "react";

const page = () => {
  return <div></div>;
};

export default page;
