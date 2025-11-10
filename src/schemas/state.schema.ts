import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class State extends Document {
  @Prop({ required: [true, 'State name required'], unique: true })
  name: string;

  @Prop({ required: [true, 'Country name required'] })
  country: string;
}

export const StateSchema = SchemaFactory.createForClass(State);
