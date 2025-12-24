import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.productRepository.create(createProductDto);
    return await this.productRepository.save(product);
  }

  findAll(): Promise<Product[]> {
    return this.productRepository.find();
  }

  findOne(id_producto: number): Promise<Product | null> {
    return this.productRepository.findOneBy({ id_producto });
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    const product = this.productRepository.update(id, updateProductDto);
    return product;
  }

  async remove(id_producto: number) {
    const product = this.productRepository.softDelete(id_producto);
    return product;
  }
}
