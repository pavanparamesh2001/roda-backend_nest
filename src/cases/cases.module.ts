import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Case, CaseSchema } from 'src/schemas/case.schema';
import { CaseController } from './cases.controller';
import { CaseService } from './cases.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Case.name, schema: CaseSchema }])],
  controllers: [CaseController],
  providers: [CaseService],
})
export class CaseModule {}
