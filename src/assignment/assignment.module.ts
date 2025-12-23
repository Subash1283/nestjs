import { Module } from "@nestjs/common";
import { AssignmentController } from "./assignment.controller";
import { AssignmentService } from "./assignment.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [],
  controllers: [AssignmentController],
  providers: [AssignmentService],
})
export class AssignmentModule {}
