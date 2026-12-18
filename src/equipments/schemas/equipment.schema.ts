import { z } from 'zod';

export const EquipmentCategorySchema = z.enum([
  'laptop',
  'camera',
  'projector',
  'audio',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

const EquipmentBaseObjectSchema = z.object({
  name: z
    .string({ error: 'ต้องระบุชื่ออุปกรณ์' })
    .trim()
    .min(1, 'ต้องระบุชื่ออุปกรณ์')
    .max(120, 'ชื่ออุปกรณ์ยาวเกิน 120 อักขระ'),
  category: EquipmentCategorySchema.optional(),
  status: EquipmentStatusSchema.default('available'),
  pricePerDay: z
    .number({ error: 'pricePerDay ต้องเป็นตัวเลข' })
    .int('pricePerDay ต้องเป็นจำนวนเต็ม')
    .min(0, 'pricePerDay ต้องตั้งแต่ 0 ขึ้นไป')
    .max(5000, 'pricePerDay ต้องไม่เกิน 5000'),
  year: z
    .number({ error: 'year ต้องเป็นตัวเลข' })
    .int('year ต้องเป็นจำนวนเต็ม')
    .min(2550, 'year ต้องตั้งแต่ 2550 ขึ้นไป')
    .max(2569, 'year ต้องไม่เกิน 2569'),
});

export const CreateEquipmentSchema = EquipmentBaseObjectSchema.refine(
  (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
  {
    path: ['pricePerDay'],
    message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
  },
);

export const UpdateEquipmentSchema = EquipmentBaseObjectSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) => {
      if (data.status === 'repair' && data.pricePerDay !== undefined) {
        return data.pricePerDay === 0;
      }
      return true;
    },
    {
      path: ['pricePerDay'],
      message: 'หาก status เป็น repair ค่า pricePerDay ต้องเป็น 0 เท่านั้น',
    },
  );

export const QueryEquipmentsSchema = z.object({
  category: EquipmentCategorySchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;