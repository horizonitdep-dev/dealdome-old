"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function AvailabilityCalendar() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2022, 1, 11)
  );
  const [startTime, setStartTime] = React.useState("10:00 AM");
  const [endTime, setEndTime] = React.useState("10:00 PM");

  return (
    <div className="w-full rounded-2xl border shadow-lg max-w-[374px] mx-auto p-4 space-y-0">
      <div className="space-y-2">
        <h2 className="text-[24px] font-medium font-poppins">Date</h2>
        <p className="font-archivo font-normal text-h3 text-[#6A737D]">
          Select days when master is available
        </p>
      </div>

      <Calendar
        buttonNextClassName="border-0 size-8 text-primary-80"
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md"
      />

      <div className="space-y-4">
        <h2 className="text-h2 font-semibold font-poppins">Time</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Select value={startTime} onValueChange={setStartTime}>
              <SelectTrigger className="rounded-2xl bg-[#EDEEF2] border-0 flex justify-center items-center gap-1 text-h4 font-poppins font-medium">
                <SelectValue placeholder="Start time" />
                <span className="text-xs text-gray-500 font-normal">Start</span>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                <SelectItem value="12:00 PM">12:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Select value={endTime} onValueChange={setEndTime}>
              <SelectTrigger className="rounded-2xl bg-[#EDEEF2] border-0 flex justify-center items-center gap-1 text-h4 font-poppins font-medium">
                <SelectValue placeholder="End time" />
                <span className="text-xs text-gray-500 font-normal">End</span>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8:00 PM">8:00 PM</SelectItem>
                <SelectItem value="9:00 PM">9:00 PM</SelectItem>
                <SelectItem value="10:00 PM">10:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
      <p className="font-poppins font-normal text-h3 text-[#6A737D] py-4">
        Select days when master is available
      </p>

      <Button
        className="w-full bg-primary-80 hover:bg-primary-60 font-poppins font-medium text-h4 text-white "
        style={{ borderRadius: "15px" }}
        onClick={() => {
          // Handle schedule setup
          // console.log("Schedule set:", { date, startTime, endTime });
        }}
      >
        Set up Schedule
      </Button>
    </div>
  );
}
