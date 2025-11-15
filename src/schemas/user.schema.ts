import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { ALLROLES } from 'src/lib/static/roles';

// 👉 Extend this interface to include comparePassword()
export interface UserDocument extends Document {
  password: string;
  name: string;
  email: string;
  profile: Record<string, any>;
  roles: string[];
  active: boolean;

  comparePassword(plaintext: string): Promise<boolean>;
}

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  password: string;

  @Prop({ required: true })
  name: string;

  @Prop({ lowercase: true, required: true, unique: true })
  email: string;

  @Prop({
    type: {
      firstName: String,
      lastName: String,
      avatar: String,
      bio: String,
      address: {
        streetName: String,
        city: String,
        state: String,
        country: String,
        zip: String,
      },
    },
  })
  profile: Record<string, any>;

  @Prop({
    type: [String],
    enum: ALLROLES,
    default: ['agent'],   // You can choose a default
  })
  roles: string[];

  @Prop({ default: true })
  active: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);

// 🔒 Hash password before save()
UserSchema.pre<UserDocument>('save', async function (next) {
  if (!this.isModified('password')) return next();

  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

// 🔑 Compare password method
UserSchema.methods.comparePassword = async function (
  plaintext: string,
): Promise<boolean> {
  return await bcrypt.compare(plaintext, this.password);
};
