import { NextResponse } from 'next/server';
import { getRooms, saveRooms } from '@/lib/db';
import { Booking } from '@/utils/hotelManager';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { startDate, endDate } = body;
        
        const rooms = getRooms();
        const booking: Booking = { startDate, endDate };
        
        const updatedRooms = rooms.map(r => {
             if (Math.random() < 0.2) {
                 return { ...r, bookings: [...r.bookings, booking] };
             }
             return r;
        });
        
        saveRooms(updatedRooms);
        return NextResponse.json({ success: true });
    } catch(e) {
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
