import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type VendorServiceLocationDocument = HydratedDocument<VendorServiceLocation>;

@Schema({ timestamps: true })
export class VendorServiceLocation {

  @Prop()
  branchName: string;

  @Prop({ default: true })
  active: boolean;

  @Prop({ type: Types.ObjectId, ref: 'Vendor' })
  vendor: Types.ObjectId;

  @Prop()
  contactNo: string;

  @Prop()
  alternateNo: string;

  @Prop()
  workHours: string;

  @Prop([{
    service: { type: Types.ObjectId, ref: 'ServiceCategory' },
    GST: Number,
    baseFee: Number,
    baseKm: Number,
    extraCostPerKm: Number,
    active: { type: Boolean, default: true }
  }])
  services: any[];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  lastModifiedBy: Types.ObjectId;

  @Prop({ default: false })
  copied: boolean;

  // ✅ FIXED BRANCH LOCATION (GeoJSON + metadata)
  @Prop({
    type: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: false },  // [lng, lat]
      address: String,
      description: String,
      branchState: String,
      branchDistrict: String,
      branchLocation: String
    }
  })
  location: any;

  // ✅ FIXED CURRENT LIVE LOCATION (GeoJSON)
  @Prop({
    type: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number] }  // [lng, lat]
    }
  })
  currentLocation: any;
}

export const VendorServiceLocationSchema =
  SchemaFactory.createForClass(VendorServiceLocation);

// ✅ Required Geo Indexes
VendorServiceLocationSchema.index({ currentLocation: '2dsphere' });
VendorServiceLocationSchema.index({ location: '2dsphere' });

