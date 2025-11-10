import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Case extends Document {
  @Prop({ default: 'RDA' })
  caseId: string;

  @Prop({ default: false })
  caseTransfer: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Policy' })
  policy: Types.ObjectId;

  @Prop()
  policyNumber: string;

  @Prop({ required: [true, 'Primary contact should be provided'] })
  primaryContactNumber: string;

  @Prop()
  secondaryContactNumber: string;

  @Prop()
  rodaFileId: string;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  agentHandled: Types.ObjectId;

  @Prop({ default: false })
  isReestimate: boolean;

  @Prop({ default: false })
  isAssigned: boolean;

  @Prop({
    type: {
      oem: { type: String },
      registrationNo: { type: String },
      model: { type: String },
      odometerReading: { type: Number },
      vehicleType: {
        type: String,
        enum: ['2W', '4W', '3W'],
      },
    },
  })
  vehicleDetails: {
    oem?: string;
    registrationNo?: string;
    model?: string;
    odometerReading?: number;
    vehicleType?: string;
  };

  @Prop({ type: Types.ObjectId, ref: 'Company' })
  company: Types.ObjectId;

  @Prop({
    type: String,
    enum: ['SHOWROOM', 'WORK SHOP', 'NA'],
    default: 'NA',
  })
  department: string;

  @Prop()
  incidentDescription: string;

  @Prop({
    type: String,
    enum: [
      'REG',
      'ROC',
      'ACTD',
      'INPROGRESS',
      'RESOLVED',
      'UNRESOLVED',
      'CLOSED',
      'VERIFIED',
      'COMPLETED',
      'CANCELLED',
    ],
    default: 'REG',
  })
  status: string;

  @Prop({ type: Types.ObjectId, ref: 'Customer' })
  customer: Types.ObjectId;

  @Prop()
  customerName: string;

  @Prop({ trim: true })
  email: string;

  @Prop()
  vehicleModel: string;

  @Prop()
  reference_no: string;

  @Prop()
  resolutionReason: string;

  @Prop()
  resolutionDescription: string;

  @Prop()
  state: string;

  @Prop({ default: false })
  copyContactNo: boolean;

  @Prop()
  district: string;

  @Prop({
    type: String,
    enum: ['ROAD', 'HOME'],
  })
  locationType: string;

  @Prop({ default: false })
  feedback: boolean;

  @Prop({ default: 0 })
  rating: number;

  @Prop()
  incidentLocation: string;

  @Prop({
    type: [
      {
        type: {
          type: String,
          enum: ['Point'],
          default: 'Point',
        },
        coordinates: {
          lat: Number,
          lng: Number,
        },
        address: String,
        description: String,
        gmapLink: String,
      },
    ],
  })
  location: {
    type: string;
    coordinates: { lat: number; lng: number };
    address?: string;
    description?: string;
    gmapLink?: string;
  }[];

  @Prop({ type: Object, default: null })
  policyDetails: Record<string, any>;

  @Prop({ type: Types.ObjectId, ref: 'Issue' })
  issue: Types.ObjectId;

  @Prop({ default: false })
  cancelled: boolean;

  @Prop({ default: '' })
  cancelReason: string;

  @Prop({ default: false })
  isResolved: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  resolvedBy: Types.ObjectId;

  @Prop({ default: null })
  resolvedAt: Date;

  @Prop({ default: null })
  resolvedDescription: string;

  @Prop()
  actualIssue: string;

  @Prop()
  actualIssueInfo: string;

  @Prop({ default: false })
  isClosed: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User' })
  closedBy: Types.ObjectId;

  @Prop({ default: null })
  closedAt: Date;

  @Prop({ default: null })
  closedRemarks: string;

  @Prop({ default: 0 })
  manualContactCount: number;
}

export const CaseSchema = SchemaFactory.createForClass(Case);

// --- Virtuals ---
CaseSchema.virtual('statusLogs', {
  ref: 'statusLog',
  foreignField: 'referenceId',
  localField: '_id',
});

CaseSchema.virtual('serviceAssigned', {
  ref: 'CaseService',
  foreignField: 'case',
  localField: '_id',
});
