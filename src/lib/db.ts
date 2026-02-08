import fs from 'fs';
import path from 'path';
import os from 'os';
import { generateHotel, Room } from '@/utils/hotelManager';

const DB_PATH = process.env.NODE_ENV === 'development' 
    ? path.join(process.cwd(), 'data', 'hotel.json')
    : path.join(os.tmpdir(), 'hotel.json');

if (!fs.existsSync(DB_PATH)) {
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(generateHotel()), 'utf8');
}

export const getRooms = (): Room[] => {
    try {
        const data = fs.readFileSync(DB_PATH, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error("DB Read Error:", error);
        return generateHotel();
    }
};

export const saveRooms = (rooms: Room[]) => {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(rooms), 'utf8');
    } catch (error) {
        console.error("DB Write Error:", error);
    }
};

export const resetDb = () => {
    saveRooms(generateHotel());
};
