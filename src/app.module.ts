import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

import { IssuesModule } from './issues/issues.module';
import { CompanyModule } from './company/company.module';
import { StateModule } from './state/state.module';
import { DistrictsModule } from './districts/district.module';
import { CaseModule } from './cases/cases.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';


import { VendorModule } from './vendor/vendor.module';
import { VendorLocationModule } from './vendor-location/vendor-location.module';

@Module({
  imports: [
    // Config
    ConfigModule.forRoot({ isGlobal: true }),

    // Database
    MongooseModule.forRoot('mongodb://127.0.0.1:27017/Replica'),

    // App Feature Modules
    IssuesModule,
    CompanyModule,
    StateModule,
    DistrictsModule,
    CaseModule,
    UserModule,
    AuthModule,

    // ✅ Add These 2 Modules
    VendorModule,
    VendorLocationModule,
  ],
})
export class AppModule {}



