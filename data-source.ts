import { DataSource } from 'typeorm';
import { Product } from './src/products/entities/product.entity';
import { User } from 'src/users/entities/user.entity';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'root',
  database: 'pedidosDB',
  entities: [Product, User],
  migrations: ['src/migrations/*.ts'],
  synchronize: false, // Desactivado porque usamos migraciones
});
