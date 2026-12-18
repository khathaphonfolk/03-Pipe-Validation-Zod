import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

export type EquipmentCategory = 'laptop' | 'camera' | 'projector' | 'audio';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  category?: EquipmentCategory;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

const INITIAL_EQUIPMENTS: Equipment[] = [
  { id: 1, name: 'MacBook Pro M3', category: 'laptop', status: 'available', pricePerDay: 500, year: 2567 },
  { id: 2, name: 'Sony A7 IV', category: 'camera', status: 'available', pricePerDay: 400, year: 2566 },
  { id: 3, name: 'Epson EB-2250U', category: 'projector', status: 'borrowed', pricePerDay: 350, year: 2565 },
  { id: 4, name: 'Shure SM7B', category: 'audio', status: 'repair', pricePerDay: 0, year: 2566 },
  { id: 5, name: 'ThinkPad X1 Carbon', category: 'laptop', status: 'available', pricePerDay: 450, year: 2567 },
  { id: 6, name: 'Canon EOS R6 II', category: 'camera', status: 'borrowed', pricePerDay: 450, year: 2567 },
  { id: 7, name: 'BenQ TK850i', category: 'projector', status: 'available', pricePerDay: 300, year: 2565 },
  { id: 8, name: 'Zoom H6 Recorder', category: 'audio', status: 'available', pricePerDay: 200, year: 2566 },
  { id: 9, name: 'Dell Latitude 7440', category: 'laptop', status: 'repair', pricePerDay: 0, year: 2566 },
  { id: 10, name: 'DJI Mic 2', category: 'audio', status: 'available', pricePerDay: 250, year: 2567 },
];

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...INITIAL_EQUIPMENTS];
  private nextId = 11;

  findAll(
    category: EquipmentCategory | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (category && item.category !== category) return false;
      return true;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const item = this.items.find((eq) => eq.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Equipment, 'id'>): Equipment {
    const item: Equipment = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(
    id: number,
    changes: Partial<Omit<Equipment, 'id'>>,
  ): Equipment {
    const item = this.findOne(id);
    const nextStatus = changes.status ?? item.status;
    const nextPrice = changes.pricePerDay ?? item.pricePerDay;

    if (nextStatus === 'repair' && nextPrice !== 0) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'pricePerDay',
            message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
          },
        ],
      });
    }

    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}