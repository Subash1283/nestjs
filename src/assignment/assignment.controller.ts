import { Controller, Get, Injectable } from "@nestjs/common";
import { AssignmentService } from "./assignment.service";

@Controller('Assignment')
export class AssignmentController{
    constructor(private readonly assignmentservice:AssignmentService
    ){}
      @Get()
      findAll() {
        return this.assignmentservice.getSubject();
      }
}