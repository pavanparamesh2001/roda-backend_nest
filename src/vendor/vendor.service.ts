import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Vendor } from 'src/schemas/vendor.schema';
import { VendorServiceLocation } from 'src/schemas/vendor-service-location.schema';
import { CreateVendorDto } from 'src/dto/create-vendor.dto';
import { UpdateVendorDto } from 'src/dto/update-vendor.dto';
import { CreateVendorLocationDto } from 'src/dto/create-vendor-location.dto';

@Injectable()
export class VendorService {
  constructor(
    @InjectModel(Vendor.name)
    private vendorModel: Model<Vendor>,
    @InjectModel(VendorServiceLocation.name)
    private vendorLocationModel: Model<VendorServiceLocation>
  ) {}

  // -------------------------------
  // Create vendor
  // -------------------------------
  async createVendor(dto: CreateVendorDto) {
    return this.vendorModel.create(dto);
  }

  // -------------------------------
  // Create vendor location (implemented)
  // -------------------------------
  async createVendorLocation(dto: CreateVendorLocationDto) {
    // vendor must be provided (controller sets dto.vendor = vendorId)
    if (!dto.vendor) {
      throw new BadRequestException('vendor id is required');
    }

    // Check vendor exists and is not deleted (optional: check active)
    const vendorExists = await this.vendorModel.findById(dto.vendor);
    if (!vendorExists) {
      throw new BadRequestException('Vendor does not exist');
    }

    // Prepare payload to match schema
    const payload: any = { ...dto };

    // Normalize services array: convert service id strings → ObjectId
    if (Array.isArray(payload.services)) {
      payload.services = payload.services.map(s => {
        if (s && s.service) {
          try {
            // If already ObjectId, leave it; else convert
            s.service = Types.ObjectId.isValid(s.service) ? new Types.ObjectId(s.service) : s.service;
          } catch {
            // leave as-is; mongoose will complain if invalid
          }
        }
        return s;
      });
    }

    // Convert provided currentLocation { lat, lng } → GeoJSON Point [lng, lat]
    if (payload.currentLocation && typeof payload.currentLocation.lat === 'number' && typeof payload.currentLocation.lng === 'number') {
      payload.currentLocation = {
        type: 'Point',
        coordinates: [payload.currentLocation.lng, payload.currentLocation.lat]
      };
    } else if (payload.currentLocation && Array.isArray(payload.currentLocation.coordinates) && payload.currentLocation.coordinates.length === 2) {
      // if user provided already in [lng, lat] form, keep it
    } else {
      // If currentLocation missing or malformed, you may choose to allow or reject.
      // Here we allow (some branches may not provide currentLocation) — remove the comment if you want to enforce.
    }

    // Create the vendor location document
    const created = await this.vendorLocationModel.create(payload);

    // Return created doc populated with vendor (so caller gets vendor details)
    const populated = await this.vendorLocationModel.findById(created._id).populate('vendor');
    return populated;
  }

  // -------------------------------
  // Getters / updates / delete
  // -------------------------------
  async getAllVendors() {
    return this.vendorModel.find({ deleted: false }).sort('-createdAt');
  }

  async getVendor(id: string) {
    const vendor = await this.vendorModel.findById(id);
    if (!vendor) throw new NotFoundException('Vendor not found');
    return vendor;
  }

  async updateVendor(id: string, dto: UpdateVendorDto) {
    return this.vendorModel.findByIdAndUpdate(id, dto, { new: true });
  }

  async deleteVendor(id: string) {
    return this.vendorModel.findByIdAndUpdate(id, { deleted: true }, { new: true });
  }

  async getVendorLocations(vendorId: string) {
    return this.vendorLocationModel.find({ vendor: vendorId });
  }
}

