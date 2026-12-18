import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenuCategory } from './menus.data.js';

const MAX_LIMIT = 50;
const ALLOWED_CATEGORIES: MenuCategory[] = [
  'rice',
  'noodle',
  'drink',
  'dessert',
];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  private validateMenuPayload(
    payload: Partial<CreateMenuDto>,
    isCreate: boolean,
  ) {
    if (isCreate || payload.name !== undefined) {
      if (
        typeof payload.name !== 'string' ||
        payload.name.trim().length < 1 ||
        payload.name.length > 120
      ) {
        throw new BadRequestException(
          'name ต้องเป็นข้อความยาว 1 ถึง 120 อักขระ',
        );
      }
    }

    if (isCreate || payload.shop !== undefined) {
      if (
        typeof payload.shop !== 'string' ||
        payload.shop.trim().length < 1 ||
        payload.shop.length > 60
      ) {
        throw new BadRequestException(
          'shop ต้องเป็นข้อความยาว 1 ถึง 60 อักขระ',
        );
      }
    }

    if (isCreate || payload.category !== undefined) {
      if (!payload.category || !ALLOWED_CATEGORIES.includes(payload.category)) {
        throw new BadRequestException(
          `category ต้องเป็นหนึ่งใน: ${ALLOWED_CATEGORIES.join(', ')}`,
        );
      }
    }

    if (isCreate || payload.price !== undefined) {
      if (
        typeof payload.price !== 'number' ||
        !Number.isInteger(payload.price) ||
        payload.price < 10 ||
        payload.price > 500
      ) {
        throw new BadRequestException(
          'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500',
        );
      }
    }

    if (isCreate || payload.spicyLevel !== undefined) {
      if (
        typeof payload.spicyLevel !== 'number' ||
        !Number.isInteger(payload.spicyLevel) ||
        payload.spicyLevel < 0 ||
        payload.spicyLevel > 5
      ) {
        throw new BadRequestException(
          'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5',
        );
      }
    }
  }

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      if (maxPrice.trim() === '') {
        throw new BadRequestException(
          'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
        );
      }
      maxPriceNumber = Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException(
          'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป',
        );
      }
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(
        `limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`,
      );
    }

    return this.menusService.findAll(
      shop,
      maxPriceNumber,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateMenuDto) {
    this.validateMenuPayload(dto, true);
    return this.menusService.create({
      name: dto.name.trim(),
      shop: dto.shop.trim(),
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    });
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    this.validateMenuPayload(dto, false);
    const changes: UpdateMenuDto = { ...dto };
    if (changes.name !== undefined) {
      changes.name = changes.name.trim();
    }
    if (changes.shop !== undefined) {
      changes.shop = changes.shop.trim();
    }
    return this.menusService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}