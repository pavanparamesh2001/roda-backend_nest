import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { State } from 'src/schemas/state.schema'; // adjust path if different

@Schema({ timestamps: true })
export class District extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: State.name, required: true })
  state: Types.ObjectId;
}

export const DistrictSchema = SchemaFactory.createForClass(District);
