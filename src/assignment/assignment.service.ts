import { Injectable } from "@nestjs/common";

@Injectable()
export class AssignmentService{
   getSubject(): string {
    return '"Science","math","social"';
  }
}