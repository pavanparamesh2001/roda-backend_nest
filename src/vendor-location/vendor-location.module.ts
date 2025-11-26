import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VendorLocationController } from './vendor-location.controller';
import { VendorLocationService } from './vendor-location.service';
import {
  VendorServiceLocation,
  VendorServiceLocationSchema
} from 'src/schemas/vendor-service-location.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: VendorServiceLocation.name, schema: VendorServiceLocationSchema }
    ])
  ],
  controllers: [VendorLocationController],
  providers: [VendorLocationService],
  exports: [VendorLocationService] 
})
export class VendorLocationModule {}
