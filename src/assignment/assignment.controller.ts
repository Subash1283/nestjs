import { Controller, Post, Body, Get, Put, Param, Delete, Patch } from '@nestjs/common';
import { AssignmentService } from './assignment.service';
import { CreateAssignmentDto } from './entity/dto/assignment.dto';


@Controller('assignments')
export class AssignmentController {
  constructor(private readonly assignmentService: AssignmentService) {}

  // Create a new assignment
  @Post('create')
  createAssignment(@Body() createDto: CreateAssignmentDto) {
    return this.assignmentService.createAssignment(createDto);
  }

  // Get all assignments
  @Get('all')
  findAllAssignments() {
    return this.assignmentService.findAssignmentList();
  }

  // Get a single assignment by ID
  @Get(':id')
  findAssignment(@Param('id') id: number) {
    return this.assignmentService.findAssignmentById(id);
  }

  // Update an assignment by ID
  @Patch('update/:id')
  updateAssignment(@Param('id') id: number, @Body() updateDto: CreateAssignmentDto) {
    return this.assignmentService.updateAssignment(id, updateDto);
  }

  // Delete an assignment by ID
  @Delete('delete/:id')
  deleteAssignment(@Param('id') id: number) {
    return this.assignmentService.deleteAssignment(id);
  }
}
