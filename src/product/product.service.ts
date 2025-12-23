import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/product.dto';
import { Product } from './entity/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  createProductList(createDto: CreateProductDto) {
    const product = this.repo.create(createDto);
    return this.repo.save(product);
  }

  findProductList() {
    return this.repo.find();
  }
}
