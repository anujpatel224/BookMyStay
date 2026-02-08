import { useMemo } from "react";
import { Room, TOTAL_FLOORS, isRoomAvailable } from "@/utils/hotelManager";

interface RoomGridProps {
  rooms: Room[];
  startDate?: string;
  endDate?: string;
  highlightedRooms?: Room[];
}

export const RoomGrid = ({ rooms, startDate, endDate, highlightedRooms }: RoomGridProps) => {
  const currentStart = startDate ? new Date(startDate).getTime() : 0;
  const currentEnd = endDate ? new Date(endDate).getTime() : 0;

  const floorRows = useMemo(() => {
    const rows = [];
    for (let f = TOTAL_FLOORS; f >= 1; f--) {
      rows.push(rooms.filter((r) => r.floor === f).sort((a,b) => a.index - b.index));
    }
    return rows;
  }, [rooms]);

  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-700 overflow-x-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-slate-300">
          Building Layout
        </h2>
        <div className="flex gap-4 text-xs">
          <span className="text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-700">
            View Date: {startDate || "..."} — {endDate || "..."}
          </span>
        </div>
      </div>

      <div className="space-y-3 min-w-[600px]">
        {floorRows.map((floorRooms, idx) => {
          const floorNum = 10 - idx;
          return (
            <div key={floorNum} className="flex items-center space-x-4">
              <div className="w-16 flex-shrink-0 text-right font-mono text-slate-500 text-sm">
                Floor {floorNum}
              </div>
              <div className="w-8 h-10 bg-slate-700/30 rounded-l border-r-2 border-slate-600 flex items-center justify-center">
                <div className="w-1 h-8 bg-slate-600 rounded-full" />
              </div>

              <div className="flex-1 flex gap-2">
                {floorRooms.map((room) => {
                  const isAvailable = startDate && endDate ? isRoomAvailable(room, currentStart, currentEnd) : true;
                  const isSelected = highlightedRooms?.some(b => b.id === room.id);
                  const isOccupied = !isAvailable && !isSelected;

                  return (
                    <div
                      key={room.id}
                      className={`
                        relative flex items-center justify-center w-12 h-10 rounded text-xs font-bold transition-all duration-300
                        ${isSelected 
                          ? 'bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.5)] scale-110 z-10' 
                          : isOccupied 
                            ? 'bg-slate-700 text-slate-500 cursor-not-allowed opacity-50' 
                            : 'bg-cyan-900/30 text-cyan-300 border border-cyan-800 hover:bg-cyan-800/50 cursor-pointer'}
                      `}
                      title={`Room ${room.number}`}
                    >
                      {room.number}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 grid grid-cols-3 gap-4 text-center text-sm text-slate-400">
        <div className="flex items-center justify-center gap-2">
           <div className="w-4 h-4 bg-cyan-900/30 border border-cyan-800 rounded"></div>
           <span>Available</span>
        </div>
        <div className="flex items-center justify-center gap-2">
           <div className="w-4 h-4 bg-green-500 rounded shadow"></div>
           <span>Just Booked</span>
        </div>
        <div className="flex items-center justify-center gap-2">
           <div className="w-4 h-4 bg-slate-700 rounded opacity-50"></div>
           <span>Occupied</span>
        </div>
      </div>
    </div>
  );
};
