import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { VendorController } from './vendor.controller';
import { VendorService } from './vendor.service';
import { Vendor, VendorSchema } from 'src/schemas/vendor.schema';
import { VendorServiceLocation, VendorServiceLocationSchema } from 'src/schemas/vendor-service-location.schema';


@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Vendor.name, schema: VendorSchema },
      { name: VendorServiceLocation.name, schema: VendorServiceLocationSchema }
    ])
  ],
  controllers: [VendorController],
  providers: [VendorService],
})
export class VendorModule {}

