import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { IssuesModule } from './issues/issues.module';
import { CompanyModule } from './company/company.module';
import { StateModule } from './state/state.module';
import { DistrictsModule } from './districts/district.module';
import { CaseModule } from './cases/cases.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/Replica'),
    IssuesModule,
    CompanyModule,
    StateModule,
    DistrictsModule,
    CaseModule
    
  ],
})
export class AppModule {}


