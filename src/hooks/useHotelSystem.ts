import { useState, useEffect, useCallback } from "react";
import { Room } from "@/utils/hotelManager";

export const useHotelSystem = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchRooms = useCallback(async () => {
      try {
          const res = await fetch('/api/rooms');
          if (res.ok) {
              const data = await res.json();
              setRooms(data);
          }
      } catch (e) {
          console.error("Failed to fetch rooms", e);
      } finally {
          setIsLoading(false);
      }
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const bookRooms = useCallback(async (count: number, startDate: number, endDate: number) => {
    try {
        const res = await fetch('/api/rooms', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ count, startDate, endDate })
        });
        
        const data = await res.json();
        
        if (res.ok && data.success) {
            await fetchRooms();
            return { success: true, result: data.result };
        } else {
             return { success: false, result: null, error: data.error };
        }
    } catch (e) {
        return { success: false, result: null, error: "Network error" };
    }
  }, [fetchRooms]);

  const resetSystem = useCallback(async () => {
    await fetch('/api/rooms/reset', { method: 'POST' });
    await fetchRooms();
  }, [fetchRooms]);

  const randomizeOccupancy = useCallback(async (startDate: number, endDate: number) => {
      await fetch('/api/rooms/randomize', {
          method: 'POST',
          body: JSON.stringify({ startDate, endDate })
      });
      await fetchRooms();
  }, [fetchRooms]);

  return {
    rooms,
    bookRooms,
    resetSystem,
    randomizeOccupancy,
    isLoading
  };
};
