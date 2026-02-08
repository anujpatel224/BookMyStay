import { useState } from "react";

interface BookingFormProps {
  isProcessing: boolean;
  onBook: (num: number, start: string, end: string) => void;
  onRandomize: (start: string, end: string) => void;
  onReset: () => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
}

export const BookingForm = ({
  onBook,
  onRandomize,
  onReset,
  startDate,
  setStartDate,
  endDate,
  setEndDate
}: BookingFormProps) => {
  const [numRooms, setNumRooms] = useState(1);

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-xl space-y-6 h-fit border border-slate-700">
      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-400">
          Booking Dates
        </label>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-xs text-slate-500">Start</span>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-white text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
          <div>
            <span className="text-xs text-slate-500">End</span>
            <input 
              type="date" 
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-2 text-white text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-slate-400">
          Number of Rooms (1-5)
        </label>
        <input
          type="number"
          min="1"
          max="5"
          value={numRooms}
          onChange={(e) => setNumRooms(parseInt(e.target.value) || 0)}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition"
        />
      </div>

      <button
        onClick={() => onBook(numRooms, startDate, endDate)}
        className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-lg transition shadow-lg shadow-cyan-900/20 active:scale-95"
      >
        Book Rooms
      </button>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onRandomize(startDate, endDate)}
          className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold py-2 rounded-lg transition"
        >
          Rand Occupancy
        </button>
        <button
          onClick={onReset}
          className="bg-red-900/50 hover:bg-red-900/70 text-red-200 font-semibold py-2 rounded-lg transition"
        >
          Reset All
        </button>
      </div>
    </div>
  );
};
