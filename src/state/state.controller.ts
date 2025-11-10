import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { StateService } from './state.service';
import { CreateStateDto } from 'src/dto/create-state.dto';
import { UpdateStateDto } from 'src/dto/update-state.dto';
import { State } from 'src/schemas/state.schema';

@Controller('states')
export class StateController {
  constructor(private readonly stateService: StateService) {}

  // 🟢 CREATE
  @Post()
  async create(@Body() dto: CreateStateDto): Promise<State> {
    return await this.stateService.createState(dto);
  }

  // 🔵 READ (Get All)
  @Get()
  async findAll(@Query() query: any): Promise<State[]> {
    return await this.stateService.getAllStates(query);
  }

  // 🟡 UPDATE
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateStateDto,
  ): Promise<State | null> {
    return await this.stateService.updateState(id, dto);
  }

  // 🔴 DELETE
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<State | null> {
    return await this.stateService.deleteState(id);
  }
}
