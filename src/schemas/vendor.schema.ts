import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, SchemaTypes, Types } from 'mongoose';

export type VendorDocument = HydratedDocument<Vendor>;

@Schema({ timestamps: true, collection: 'vendors' })
export class Vendor {

  @Prop({ required: true, unique: true })
  vendorCode: string;

  @Prop()
  name: string;

  @Prop({ enum: ['Active', 'Inactive'], default: 'Active' })
  status: string;

  @Prop()
  contactPerson: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  lastHandledBy: Types.ObjectId;

  @Prop({
    type: {
      primary: { type: String, unique: false },
      secondary: String,
      whatsappNo: String,
      backup: String
    }
  })
  contactNo: {
    primary: string;
    secondary?: string;
    whatsappNo?: string;
    backup?: string;
  };

  @Prop()
  address: string;

  @Prop()
  pincode: number;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ default: false })
  gst: boolean;

  @Prop()
  gstNo: string;

  @Prop()
  gstPercentage: string;

  @Prop()
  legalName: string;

  @Prop({ lowercase: true })
  email: string;

  @Prop({ enum: ['2W', '4W', 'Both'] })
  vendorType: string;

  @Prop()
  state: string;

  @Prop()
  district: string;

  @Prop()
  agentName: string;

  @Prop()
  location: string;

  @Prop()
  DOB: string;

  @Prop({
    type: {
      accountNo: String,
      name: String,
      bank: String,
      branch: String,
      ifsc: String,
      panNo: String,
      gpayNo: String
    }
  })
  bankAccountDetails: any;

  @Prop()
  remarks: string;

  @Prop({ default: false })
  copied: boolean;

  @Prop({ default: false })
  copyWhatsappNo: boolean;

  @Prop({ default: false })
  copyVendorCode: boolean;

  @Prop({ default: true })
  active: boolean;

  @Prop({ default: false })
  deleted: boolean;
}

export const VendorSchema = SchemaFactory.createForClass(Vendor);
