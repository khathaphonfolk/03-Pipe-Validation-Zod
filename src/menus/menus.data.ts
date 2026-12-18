export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าศรี', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'ก๋วยเตี๋ยวลุงชัย', category: 'noodle', price: 45, spicyLevel: 2 },
  { id: 3, name: 'ชาเย็นโบราณ', shop: 'ร้านน้ำพี่นก', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 4, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ครัวป้าศรี', category: 'rice', price: 65, spicyLevel: 4 },
  { id: 5, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ก๋วยเตี๋ยวลุงชัย', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 6, name: 'เฉาก๊วยนมสด', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 25, spicyLevel: 0 },
  { id: 7, name: 'ข้าวมันไก่ต้ม', shop: 'ข้าวมันไก่เจ๊หมวย', category: 'rice', price: 50, spicyLevel: 0 },
  { id: 8, name: 'โกโก้เย็นหวานน้อย', shop: 'ร้านน้ำพี่นก', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 10, name: 'ก๋วยเตี๋ยวต้มยำไข่ยางมะตูม', shop: 'ก๋วยเตี๋ยวลุงชัย', category: 'noodle', price: 60, spicyLevel: 5 },
];