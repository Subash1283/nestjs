import { Controller, Post, Body, Get } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/product.dto';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post('createProduct')
  createProduct(@Body() createProductDto: CreateProductDto) {
    return this.productService.createProductList(createProductDto);
  }

  @Get('findProduct')
  findProductList() {
    return this.productService.findProductList();
  }
}
