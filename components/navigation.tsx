/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Button } from "./ui/button";

interface NavigateButtonProps {
  latitude: number;
  longitude: number;
}

const NavigateButton: React.FC<NavigateButtonProps> = ({
  latitude,
  longitude,
}) => {
  const handleNavigate = () => {
    const userAgent =
      navigator.userAgent || navigator.vendor || (window as any).opera;

    let url = "";

    if (/android/i.test(userAgent)) {
      url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    } else if (
      /iPad|iPhone|iPod/.test(userAgent) &&
      !(window as any).MSStream
    ) {
      url = `http://maps.apple.com/?daddr=${latitude},${longitude}`;
    } else {
      // fallback: open Google Maps in browser
      url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    }

    window.open(url, "_blank");
  };

  return (
    <Button
      variant={"link"}
      onClick={handleNavigate}
      className=" text-primary underline"
    >
      View direction
    </Button>
  );
};

export default NavigateButton;
