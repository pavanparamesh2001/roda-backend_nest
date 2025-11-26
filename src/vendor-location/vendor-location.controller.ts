import { Controller, Get, Query, Res, BadRequestException } from '@nestjs/common';
import { VendorLocationService } from './vendor-location.service';
import { VendorLocationFilterDto } from 'src/dto/vendor-location-filter.dto';

@Controller('vendor-locations')
export class VendorLocationController {

  constructor(private service: VendorLocationService) {}

  // -----------------------------------------------
  // GET ALL LOCATIONS WITH FILTERING
  // -----------------------------------------------
  @Get()
  getAllLocations(@Query() query: VendorLocationFilterDto) {
    return this.service.getAllVendorServiceLocations(query);
  }

  // -----------------------------------------------
  // GET NEAREST VENDORS FOR CASE ASSIGN
  // -----------------------------------------------
  @Get('assign-case')
  async getVendorsForCaseAssign(
    @Query('serviceCatId') serviceCatId: string,
    @Query('caseLocation') caseLocation: string,
    @Query('distance') distance: string
  ) {
    if (!serviceCatId) throw new BadRequestException('serviceCatId required');
    if (!caseLocation) throw new BadRequestException('caseLocation required');

    const loc = JSON.parse(caseLocation);
    const dist = Number(distance) || 10;

    return this.service.getVendorsForCaseAssign(serviceCatId, loc, dist);
  }
}
