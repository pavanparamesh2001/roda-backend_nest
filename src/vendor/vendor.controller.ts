import { Body, Controller, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { VendorService } from './vendor.service';


import { CreateVendorDto } from 'src/dto/create-vendor.dto';
import { UpdateVendorDto } from 'src/dto/update-vendor.dto';
import { CreateVendorLocationDto } from 'src/dto/create-vendor-location.dto';

@Controller('vendors')
export class VendorController {
  constructor(private vendorService: VendorService) {}

  @Post()
  createVendor(@Body() dto: CreateVendorDto) {
    return this.vendorService.createVendor(dto);
  }

  @Get()
  getAllVendors() {
    return this.vendorService.getAllVendors();
  }

  @Get(':id')
  getVendor(@Param('id') id: string) {
    return this.vendorService.getVendor(id);
  }

  @Put(':id')
  updateVendor(@Param('id') id: string, @Body() dto: UpdateVendorDto) {
    return this.vendorService.updateVendor(id, dto);
  }

  @Delete(':id')
  deleteVendor(@Param('id') id: string) {
    return this.vendorService.deleteVendor(id);
  }

  // Vendor Locations
 @Post(':id/locations')
createVendorLocation(
  @Param('id') vendorId: string,
  @Body() dto: CreateVendorLocationDto,
) {
  dto.vendor = vendorId;  // <-- IMPORTANT
  return this.vendorService.createVendorLocation(dto);
}


  @Get(':id/locations')
  getVendorLocations(@Param('id') id: string) {
    return this.vendorService.getVendorLocations(id);
  }
}
