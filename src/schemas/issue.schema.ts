import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Issue extends Document {
  @Prop({ required: [true, 'An issue should have a name'], unique: true })
  name: string;

  @Prop({ required: [true, 'Issue should have a description'] })
  description: string;

  @Prop({ default: '' })
  image: string;
}

export const IssueSchema = SchemaFactory.createForClass(Issue);

