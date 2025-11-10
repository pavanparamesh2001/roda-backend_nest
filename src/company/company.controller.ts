import {
  Controller,
  Post,
  Get,
  Delete,
  Put,
  Body,
  Param,
  Res,
} from '@nestjs/common';
import { CompanyService } from './company.service';

import type { Response } from 'express';
import { CreateCompanyDto } from 'src/dto/create-company.dto';
import { UpdateCompanyDto } from 'src/dto/update-company.dto';

@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  // CREATE
  @Post()
  async createCompany(@Body() body: CreateCompanyDto, @Res() res: Response) {
    try {
      const company = await this.companyService.createCompany(body);
      return res.status(201).json({
        status: 'success',
        data: { company },
      });
    } catch (error) {
      return res.status(400).json({
        status: 'fail',
        message: error.message,
      });
    }
  }

  // READ ALL
  @Get()
  async getAllCompanies(@Res() res: Response) {
    try {
      const companies = await this.companyService.getAllCompanies();
      return res.status(200).json({
        status: 'success',
        results: companies.length,
        data: { companies },
      });
    } catch (error) {
      return res.status(404).json({
        status: 'fail',
        message: error.message,
      });
    }
  }

  // UPDATE
  @Put(':id')
  async updateCompany(
    @Param('id') id: string,
    @Body() body: UpdateCompanyDto,
    @Res() res: Response,
  ) {
    try {
      const updated = await this.companyService.updateCompany(id, body);
      return res.status(200).json({
        status: 'success',
        data: { company: updated },
      });
    } catch (error) {
      return res.status(400).json({
        status: 'fail',
        message: error.message,
      });
    }
  }

  // DELETE
  @Delete(':id')
  async deleteCompany(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.companyService.deleteCompany(id);
      return res.status(200).json({
        status: 'success',
        message: 'Company deleted successfully!',
      });
    } catch (error) {
      return res.status(400).json({
        status: 'fail',
        message: error.message,
      });
    }
  }
}
