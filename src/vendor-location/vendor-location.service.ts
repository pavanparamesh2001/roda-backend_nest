import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { VendorLocationFilterDto } from 'src/dto/vendor-location-filter.dto';
import { VendorServiceLocation } from 'src/schemas/vendor-service-location.schema';

@Injectable()
export class VendorLocationService {

  constructor(
    @InjectModel(VendorServiceLocation.name)
    private locationModel: Model<VendorServiceLocation>
  ) {}

  // -----------------------------------------------
  // GET ALL LOCATIONS WITH FILTERING
  // -----------------------------------------------
  async getAllVendorServiceLocations(query: VendorLocationFilterDto) {
    const filter: any = {};

    if (query.serviceType)
      filter['services.service'] = new Types.ObjectId(query.serviceType);

    if (query.state)
      filter['location.branchState'] = new RegExp(query.state, 'i')

    if (query.district)
      filter['location.branchDistrict'] = new RegExp(query.district, 'i');

    if (query.location)
      filter['location.branchLocation'] = new RegExp(query.location, 'i');

    if (query.branchName)
      filter['branchName'] = new RegExp(query.branchName, 'i');

    if (query.contactNo)
      filter['$or'] = [
        { contactNo: query.contactNo.trim() },
        { alternateNo: query.contactNo.trim() }
      ];

    if (query.active !== undefined)
      filter['active'] = query.active;

    if (query.vendorCode)
      filter['vendor.vendorCode'] = new RegExp(query.vendorCode, 'i');

    const page = query.page || 1;
    const limit = query.limit || 10;
    const skip = (page - 1) * limit;

    const result = await this.locationModel.aggregate([
      {
        $lookup: {
          from: 'vendors',
          localField: 'vendor',
          foreignField: '_id',
          as: 'vendor'
        }
      },
      { $unwind: '$vendor' },
      { $match: filter },
      {
        $facet: {
          metadata: [{ $count: 'total' }],
          data: [{ $skip: skip }, { $limit: limit }]
        }
      },
      {
        $project: {
          total: { $arrayElemAt: ['$metadata.total', 0] },
          data: 1
        }
      }
    ]);

    return {
      total: result[0]?.total || 0,
      data: result[0]?.data || []
    };
  }

  // -----------------------------------------------
  // GET NEAREST VENDORS FOR ASSIGNING CASE
  // -----------------------------------------------
  async getVendorsForCaseAssign(serviceCatId: string, loc: any, distanceKm: number) {
    if (!loc?.lat || !loc?.lng)
      throw new BadRequestException('caseLocation lat & lng required');

    const maxDistance = distanceKm * 1000; // km → meters

    const vendors = await this.locationModel.find({
      services: { $elemMatch: { active: true, service: serviceCatId } },
      currentLocation: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [loc.lng, loc.lat]
          },
          $maxDistance: maxDistance
        }
      },
      active: true
    }).populate({
      path: 'vendor',
      match: { active: true }
    });

    return vendors.filter(v => v.vendor); // remove null vendor relations
  }
}
