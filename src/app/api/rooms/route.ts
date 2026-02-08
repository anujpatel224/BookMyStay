import { NextResponse } from 'next/server';
import { getRooms, saveRooms } from '@/lib/db';
import { findBestBooking, Booking } from '@/utils/hotelManager';

export async function GET() {
    return NextResponse.json(getRooms());
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { count, startDate, endDate } = body;

        if (!count || !startDate || !endDate) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const rooms = getRooms();
        const result = findBestBooking(rooms, count, startDate, endDate);

        if (result) {
            const newBooking: Booking = { startDate, endDate };
            const bookedIds = new Set(result.rooms.map(r => r.id));
            
            const updatedRooms = rooms.map(r => 
                bookedIds.has(r.id) 
                ? { ...r, bookings: [...r.bookings, newBooking] } 
                : r
            );

            saveRooms(updatedRooms);
            return NextResponse.json({ success: true, result });
        } else {
            return NextResponse.json({ success: false, error: 'Not enough rooms available' }, { status: 409 });
        }
    } catch (e) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
