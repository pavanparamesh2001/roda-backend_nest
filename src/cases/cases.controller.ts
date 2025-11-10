import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  Res,
  HttpStatus,
} from '@nestjs/common';
import { CaseService } from './cases.service';
import { CreateCaseDto } from 'src/dto/create-case.dto';
import { UpdateCaseDto } from 'src/dto/update-case.dto';
import type { Response } from 'express';

@Controller('cases')
export class CaseController {
  constructor(private readonly caseService: CaseService) {}

  /** CREATE CASE */
  @Post()
  async create(@Body() dto: CreateCaseDto, @Res() res: Response) {
    try {
      const createdCase = await this.caseService.createCase(dto);
      return res.status(HttpStatus.CREATED).json({
        status: 'success',
        message: 'Case created successfully',
        data: createdCase,
      });
    } catch (error) {
      console.error('Error creating case:', error);
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ status: 'fail', message: error.message });
    }
  }

  /** ✅ GET ALL CASES WITH FILTERS + PAGINATION */
  @Get()
  async getAll(@Query() query: any, @Res() res: Response) {
    try {
      const result = await this.caseService.getAllCases(query);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        total: result.total,
        data: result.cases,
      });
    } catch (error) {
      console.error('Error fetching all cases:', error);
      return res
        .status(HttpStatus.BAD_REQUEST)
        .json({ status: 'fail', message: error.message });
    }
  }

  /** GET CASE BY ID */
  @Get(':id')
  async getById(@Param('id') id: string, @Res() res: Response) {
    try {
      const caseData = await this.caseService.getCaseById(id);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        data: caseData,
      });
    } catch (error) {
      console.error('Error fetching case by ID:', error);
      return res
        .status(error.status || HttpStatus.NOT_FOUND)
        .json({ status: 'fail', message: error.message });
    }
  }

  /** UPDATE CASE */
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateCaseDto,
    @Res() res: Response,
  ) {
    try {
      const updatedCase = await this.caseService.updateCase(id, dto);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        message: 'Case updated successfully',
        data: updatedCase,
      });
    } catch (error) {
      console.error('Error updating case:', error);
      return res
        .status(error.status || HttpStatus.BAD_REQUEST)
        .json({ status: 'fail', message: error.message });
    }
  }

  /** DELETE CASE */
  @Delete(':id')
  async delete(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.caseService.deleteCase(id);
      return res.status(HttpStatus.OK).json({
        status: 'success',
        message: 'Case deleted successfully',
      });
    } catch (error) {
      console.error('Error deleting case:', error);
      return res
        .status(error.status || HttpStatus.BAD_REQUEST)
        .json({ status: 'fail', message: error.message });
    }
  }
}


