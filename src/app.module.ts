import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { AssignmentModule } from './assignment/assignment.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1122',
      database: 'nest_db',
      autoLoadEntities: true,
      synchronize: true, // ❗ true only for development
    }),
    ProductModule,AssignmentModule],  //here we add modules according to the project module we created
    
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
