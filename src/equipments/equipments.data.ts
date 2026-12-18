export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 Mirrorless Camera', type: 'camera', status: 'available', pricePerDay: 350, year: 2566 },
  { id: 2, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'borrowed', pricePerDay: 500, year: 2566 },
  { id: 3, name: 'DHT22 Temperature & Humidity Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'Epson EB-X51 3LCD Projector', type: 'projector', status: 'available', pricePerDay: 400, year: 2565 },
  { id: 5, name: 'Sony Alpha A7 IV Body', type: 'camera', status: 'repair', pricePerDay: 650, year: 2567 },
  { id: 6, name: 'MacBook Air M2 13-inch', type: 'laptop', status: 'available', pricePerDay: 550, year: 2566 },
  { id: 7, name: 'Ultrasonic HC-SR04 Distance Sensor Pack', type: 'sensor', status: 'borrowed', pricePerDay: 40, year: 2563 },
  { id: 8, name: 'BenQ MW560 WXGA Projector', type: 'projector', status: 'borrowed', pricePerDay: 300, year: 2565 },
  { id: 9, name: 'Raspberry Pi 5 8GB Starter Kit', type: 'sensor', status: 'available', pricePerDay: 120, year: 2567 },
  { id: 10, name: 'Dell Latitude 5440 Laptop', type: 'laptop', status: 'available', pricePerDay: 450, year: 2567 },
];

