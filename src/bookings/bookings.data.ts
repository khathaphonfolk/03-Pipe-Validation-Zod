export type MeetingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-11', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'สมหญิง รักเรียน', date: '2026-12-11', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'กิตติพงษ์ วิศวกร', date: '2026-12-12', startHour: 10, hours: 2 },
  { id: 4, room: 'R301', bookedBy: 'ณัฐธิดา บริหาร', date: '2026-12-12', startHour: 14, hours: 1 },
  { id: 5, room: 'R402', bookedBy: 'พิมพ์ชนก ออกแบบ', date: '2026-12-13', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'ธนากร พัฒนา', date: '2026-12-14', startHour: 11, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'อารยา ข้อมูล', date: '2026-12-15', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'สุภชัย เครือข่าย', date: '2026-12-16', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'จิราพร ทดสอบ', date: '2026-12-17', startHour: 16, hours: 1 },
  { id: 10, room: 'R302', bookedBy: 'วรพล ระบบงาน', date: '2026-12-18', startHour: 10, hours: 2 },
];