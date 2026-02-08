# Hotel Reservation System

An intelligent hotel room reservation system built with Next.js, featuring an optimal room allocation algorithm that minimizes travel time for guests.

## 🚀 Features

- **Optimal Room Allocation**:
  - Prioritizes booking rooms on the same floor to minimize horizontal travel.
  - Falls back to minimizing total travel time (vertical + horizontal) across multiple floors if necessary.
- **Date Range Support**:
  - Book rooms for specific start and end dates.
  - Handles overlapping bookings intelligently.
- **Persistent State**:
  - Valid bookings are stored in a server-side JSON file database (`data/hotel.json`), persisting across server restarts and different user sessions.
- **API-Driven Architecture**:
  - All logic resides in Next.js API routes (`/api/rooms`).
  - Frontend is a clean consumer of these APIs.
- **Interactive UI**:
  - Visual grid representation of all 10 floors and rooms.
  - Color-coded status: Available, Occupied, Just Booked.
  - Toast notifications for user feedback.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Directory)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks + Server-Side File Persistence
- **Database**: JSON File System (for simplicity and portability)

## 📦 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/anujpatel224/BookMyStay.git
    cd BookMyStay
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
├── src
│   ├── app
│   │   ├── api         # Backend API Routes
│   │   │   └── rooms   # Booking logic endpoints
│   │   └── page.tsx    # Main UI Controller
│   ├── components      # Reusable UI Components
│   │   ├── BookingForm.tsx
│   │   ├── RoomGrid.tsx
│   │   └── ui
│   ├── hooks           # Custom React Hooks
│   │   └── useHotelSystem.ts
│   ├── lib             # Backend Utilities
│   │   └── db.ts       # JSON DB Manager
│   └── utils
│       └── hotelManager.ts  # Core Booking Algorithm
├── data                # Persisted JSON data
└── public              # Static assets
```

## 🔌 API Endpoints

-   `GET /api/rooms`: Fetch current room state.
-   `POST /api/rooms/book`: Book rooms.
    -   Body: `{ "count": number, "startDate": timestamp, "endDate": timestamp }`
-   `POST /api/rooms/reset`: Reset the hotel to empty state.
-   `POST /api/rooms/randomize`: Randomly occupy rooms for testing.

## 🧪 Verification

A standalone verification script is included to test the core algorithm logic:

```bash
npx ts-node verify.ts
```
