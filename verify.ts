
import { findBestBooking, generateHotel, Room, isRoomAvailable } from './src/utils/hotelManager';

// Mock hotel setup helper
function setupMockHotel(occupiedIds: number[], start: number, end: number): Room[] {
    const rooms = generateHotel();
    const occupiedSet = new Set(occupiedIds.map(n => n.toString()));
    return rooms.map(r => occupiedSet.has(r.id) ? { 
        ...r, 
        bookings: [{ startDate: start, endDate: end }] 
    } : r);
}

function runTests() {
    console.log("Starting Verification Tests (Date Aware)...\n");
    let passed = 0;
    let failed = 0;

    const assert = (desc: string, actualRooms: Room[] | null, expectedIds: number[]) => {
        if (!actualRooms) {
            console.error(`[FAIL] ${desc}: Expected ${expectedIds}, but got NO RESULT`);
            failed++;
            return;
        }
        const actualIds = actualRooms.map(r => r.number).sort((a,b) => a-b);
        const expectedSorted = expectedIds.sort((a,b) => a-b);
        const match = JSON.stringify(actualIds) === JSON.stringify(expectedSorted);
        
        if (match) {
            console.log(`[PASS] ${desc}`);
            passed++;
        } else {
            console.error(`[FAIL] ${desc}: Expected ${JSON.stringify(expectedSorted)}, Got ${JSON.stringify(actualIds)}`);
            failed++;
        }
    };
    
    const TODAY = 1000;
    const TOMORROW = 2000;
    const NEXT_WEEK = 5000;
    const NEXT_WEEK_END = 6000;

    // Scenario 1: Empty Hotel, Book 4 Rooms.
    const emptyHotel = generateHotel();
    const res1 = findBestBooking(emptyHotel, 4, TODAY, TOMORROW);
    assert("Book 4 on empty hotel", res1?.rooms || null, [101, 102, 103, 104]);

    // Scenario 2: Overlapping Booking
    // Occupy 101-104 for TODAY-TOMORROW
    const occupiedHotel = setupMockHotel([101, 102, 103, 104], TODAY, TOMORROW);
    
    // Try to book SAME dates -> Should push to next rooms (105-108)
    const res2 = findBestBooking(occupiedHotel, 4, TODAY, TOMORROW);
    assert("Overlap: Shifts to next available", res2?.rooms || null, [105, 106, 107, 108]);
    
    // Scenario 3: Non-Overlapping Booking
    // Try to book NEXT WEEK -> Should reuse 101-104
    const res3 = findBestBooking(occupiedHotel, 4, NEXT_WEEK, NEXT_WEEK_END);
    assert("No Overlap: Reuses best rooms", res3?.rooms || null, [101, 102, 103, 104]);

    console.log(`\nTests Completed: ${passed} Passed, ${failed} Failed`);
}

runTests();
