"use client";

import { useState, useEffect } from "react";
import { useHotelSystem } from "@/hooks/useHotelSystem";
import { RoomGrid } from "@/components/RoomGrid";
import { BookingForm } from "@/components/BookingForm";
import Toast, { ToastType } from "@/components/ui/Toast";
import { Room } from "@/utils/hotelManager";

export default function Home() {
  const { rooms, bookRooms, resetSystem, randomizeOccupancy } = useHotelSystem();
  
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [toast, setToast] = useState<{ msg: string; type: ToastType } | null>(null);
  const [lastBooking, setLastBooking] = useState<{ result: any } | null>(null);

  const handleBook = async (num: number, start: string, end: string) => {
    if (num < 1 || num > 5) {
      setToast({ msg: "Please select between 1 and 5 rooms.", type: "error" });
      return;
    }
    if (!start || !end) {
      setToast({ msg: "Please select start and end dates.", type: "error" });
      return;
    }
    const sTime = new Date(start).getTime();
    const eTime = new Date(end).getTime();
    if (sTime >= eTime) {
      setToast({ msg: "End date must be after start date.", type: "error" });
      return;
    }

    const { success, result, error } = await bookRooms(num, sTime, eTime);
    if (success) {
      setLastBooking({ result });
      setToast({ 
        msg: `Successfully booked ${result.rooms.length} rooms! (${result.type})`, 
        type: "success" 
      });
    } else {
      setToast({ msg: error || "Not enough rooms available for these dates.", type: "error" });
    }
  };

  const handleRandomize = (start: string, end: string) => {
    if (!start || !end) return;
    randomizeOccupancy(new Date(start).getTime(), new Date(end).getTime());
    setToast({ msg: "Randomized occupancy updated.", type: "info" });
    setLastBooking(null);
  };

  const handleReset = () => {
    resetSystem();
    setLastBooking(null);
    setToast({ msg: "System reset successfully.", type: "info" });
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-8 flex flex-col items-center">
      {toast && (
        <Toast 
          message={toast.msg} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
        Hotel Room Reservation System
      </h1>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        <BookingForm 
          isProcessing={false}
          onBook={handleBook}
          onRandomize={handleRandomize}
          onReset={handleReset}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
        />

        <div className="lg:col-span-2">
            <RoomGrid 
              rooms={rooms}
              startDate={startDate}
              endDate={endDate}
              highlightedRooms={lastBooking?.result?.rooms}
            />
            
            {lastBooking && (
                <div className="mt-4 p-4 bg-green-900/20 border border-green-800 rounded-lg animate-fadeIn text-center">
                     <p className="text-green-400 font-mono">
                        Last Booking Cost: {lastBooking.result.cost} mins ({lastBooking.result.type})
                     </p>
                </div>
            )}
        </div>
      </div>
    </main>
  );
}
