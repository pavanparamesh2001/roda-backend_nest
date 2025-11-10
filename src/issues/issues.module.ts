import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IssuesService } from './issues.service';
import { IssuesController } from './issues.controller';

import { MulterModule } from '@nestjs/platform-express';
import { Issue, IssueSchema } from 'src/schemas/issue.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Issue.name, schema: IssueSchema }]),
    MulterModule.register({
      dest: './public/uploads', // default upload path
    }),
  ],
  controllers: [IssuesController],
  providers: [IssuesService],
})
export class IssuesModule {}

