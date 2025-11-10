import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { DistrictsService } from './district.service';
import { CreateDistrictDto } from 'src/dto/create-district.dto';
import { UpdateDistrictDto } from 'src/dto/update-district.dto';


@Controller('districts')
export class DistrictsController {
  constructor(private readonly districtsService: DistrictsService) {}

  @Post()
  async create(@Body() dto: CreateDistrictDto) {
    return this.districtsService.createDistrict(dto);
  }

  @Get()
  async getAll() {
    return this.districtsService.getAllDistricts();
  }

  @Get('state/:stateId')
  async getByState(@Param('stateId') stateId: string) {
    return this.districtsService.getDistrictsByState(stateId);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateDistrictDto) {
    return this.districtsService.updateDistrict(id, dto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.districtsService.deleteDistrict(id);
  }
}
