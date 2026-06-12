import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProcurementService } from './procurement.service';
import { CreateProcurementDto } from './dto/create-procurement.dto';


@Controller('procurement')
export class ProcurementController {
  constructor(
    private readonly service:
      ProcurementService,
  ) {}

  @Post()
  create(
    @Body()
    dto: CreateProcurementDto,
  ) {
    return this.service.createTask(
      dto,
    );
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

   @Patch(':taskId/approve')
  async approveTask(
    @Param('taskId')
    taskId: string,
  ) {
    return this.service.approveTask(
      taskId,
    );
  }
}