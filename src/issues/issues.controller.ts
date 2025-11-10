import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  Put,
  Res,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { IssuesService } from './issues.service';

import type { Response } from 'express';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { CreateIssueDto } from 'src/dto/create-issue.dto';
import { UpdateIssueDto } from 'src/dto/update-issue.dto';

@Controller('issues') //This sets the base route for all endpoints in this controller

//So every route inside will start with issues.
export class IssuesController {
  constructor(private readonly issueService: IssuesService) {}

  // CREATE
  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadPath = join(__dirname, '../../public/uploads');
          if (!existsSync(uploadPath)) mkdirSync(uploadPath, { recursive: true });
          cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}-${file.originalname}`);
        },
      }),
    }),
  )
  async createIssue(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: CreateIssueDto,
    @Res() res: Response,
  ) {
    try {
      if (file) body.image = `/public/uploads/${file.filename}`;
      const issue = await this.issueService.createIssue(body);
      return res.status(201).json({ status: 'success', data: { issue } });
    } catch (error) {
      return res.status(400).json({ status: 'fail', message: error.message });
    }
  }

  // READ ALL
 
 @Get()
async getAllIssues(@Query() query: any, @Res() res: Response) {
  try {
    const { issues, total } = await this.issueService.getAllIssues(query);
    return res.status(200).json({
      status: 'success',
      total,
      results: issues.length,
      data: { issues },
    });
  } catch (error) {
    return res.status(404).json({ status: 'fail', message: error.message });
  }
}


  // UPDATE
  @Put(':id')//handles updates for a specific issue ID.
  @UseInterceptors(
    FileInterceptor('image', {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadPath = join(__dirname, '../../public/uploads');
          if (!existsSync(uploadPath)) mkdirSync(uploadPath, { recursive: true });
          cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
          const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}-${file.originalname}`);
        },
      }),
    }),
  )
  async updateIssue( //(UpdateIssueDto) ensures validation of the fields being updated.
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: UpdateIssueDto,
    @Res() res: Response,
  ) {
    try {
      if (file) body.image = `/public/uploads/${file.filename}`;
      const updated = await this.issueService.updateIssue(id, body);
      return res.status(200).json({ status: 'success', data: { issue: updated } });
    } catch (error) {
      return res.status(404).json({ status: 'fail', message: error.message });
    }
  }

  // DELETE
  @Delete(':id')
  async deleteIssue(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.issueService.deleteIssue(id);
      return res.status(200).json({ status: 'success', message: 'Deleted!' });
    } catch (error) {
      return res.status(404).json({ status: 'fail', message: error.message });
    }
  }
}
