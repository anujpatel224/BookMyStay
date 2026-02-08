export interface Booking {
  startDate: number;
  endDate: number;
}

export interface Room {
  floor: number;
  number: number;
  index: number;
  id: string;
  bookings: Booking[];
}

export interface BookingResult {
  rooms: Room[];
  cost: number;
  type: 'SingleFloor' | 'MultiFloor';
}

export const TOTAL_FLOORS = 10;

export const GET_ROOMS_ON_FLOOR = (floor: number) => {
  if (floor === 10) return 7;
  return 10;
};

export const generateHotel = (): Room[] => {
  const rooms: Room[] = [];
  for (let f = 1; f <= TOTAL_FLOORS; f++) {
    const count = GET_ROOMS_ON_FLOOR(f);
    for (let i = 1; i <= count; i++) {
      const roomNum = f * 100 + i;
      rooms.push({
        floor: f,
        number: roomNum,
        index: i,
        id: `${roomNum}`,
        bookings: [],
      });
    }
  }
  return rooms.sort((a, b) => {
    if (a.floor !== b.floor) return a.floor - b.floor;
    return a.index - b.index;
  });
};

export const isRoomAvailable = (room: Room, start: number, end: number): boolean => {
  return !room.bookings.some(booking => {
    return booking.startDate <= end && booking.endDate >= start;
  });
};

export const calculateTravelTime = (r1: Room, r2: Room): number => {
  if (r1.floor === r2.floor) {
    return Math.abs(r1.index - r2.index);
  }
  const verticalTime = Math.abs(r1.floor - r2.floor) * 2;
  return r1.index + r2.index + verticalTime;
};

export const calculateBookingScore = (rooms: Room[]): number => {
  if (rooms.length <= 1) return 0;
  
  let maxDist = 0;
  for (let i = 0; i < rooms.length; i++) {
    for (let j = i + 1; j < rooms.length; j++) {
      const dist = calculateTravelTime(rooms[i], rooms[j]);
      if (dist > maxDist) maxDist = dist;
    }
  }
  return maxDist;
};

export const findBestBooking = (
  allRooms: Room[],
  count: number,
  startDate: number,
  endDate: number
): BookingResult | null => {
  const availableRooms = allRooms.filter(r => isRoomAvailable(r, startDate, endDate));
  
  if (availableRooms.length < count) return null;

  let bestSingleFloorRooms: Room[] | null = null;
  let minSpan = Infinity;

  const byFloor = new Map<number, Room[]>();
  for (const r of availableRooms) {
    if (!byFloor.has(r.floor)) byFloor.set(r.floor, []);
    byFloor.get(r.floor)!.push(r);
  }

  for (const [floor, rooms] of byFloor.entries()) {
    rooms.sort((a, b) => a.index - b.index);
    if (rooms.length >= count) {
      for (let i = 0; i <= rooms.length - count; i++) {
        const window = rooms.slice(i, i + count);
        const span = window[window.length - 1].index - window[0].index;
        
        if (span < minSpan) {
          minSpan = span;
          bestSingleFloorRooms = window;
        } else if (span === minSpan) {
             if (bestSingleFloorRooms && floor < bestSingleFloorRooms[0].floor) {
                 bestSingleFloorRooms = window;
             }
        }
      }
    }
  }

  if (bestSingleFloorRooms) {
    return {
      rooms: bestSingleFloorRooms,
      cost: minSpan, 
      type: 'SingleFloor',
    };
  }

  let bestMultiRooms: Room[] | null = null;
  let minMultiScore = Infinity;

  for (const seedRoom of availableRooms) {
      const neighbors = availableRooms.map(r => ({
          room: r,
          dist: calculateTravelTime(seedRoom, r)
      }));
      
      neighbors.sort((a, b) => a.dist - b.dist);
      
      if (neighbors.length < count) continue;
      const candidateSet = neighbors.slice(0, count).map(n => n.room);
      
      const score = calculateBookingScore(candidateSet);
      
      if (score < minMultiScore) {
          minMultiScore = score;
          bestMultiRooms = candidateSet;
      }
  }

  if (bestMultiRooms) {
      return {
          rooms: bestMultiRooms,
          cost: minMultiScore,
          type: 'MultiFloor'
      };
  }

  return null;
};
