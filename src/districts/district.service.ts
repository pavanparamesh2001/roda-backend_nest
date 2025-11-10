import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateDistrictDto } from 'src/dto/create-district.dto';
import { UpdateDistrictDto } from 'src/dto/update-district.dto';
import { District } from 'src/schemas/district.schema';

@Injectable()
export class DistrictsService {
  constructor(
    @InjectModel(District.name) private districtModel: Model<District>,
  ) {}

  async createDistrict(dto: CreateDistrictDto): Promise<District> {
    const created = new this.districtModel(dto);
    return created.save();
  }

  async getAllDistricts(): Promise<District[]> {
    return this.districtModel.find().populate('state').exec();
  }

  async getDistrictsByState(stateId: string): Promise<District[]> {
    return this.districtModel
      .find({ state: new Types.ObjectId(stateId) })
      .populate('state')
      .exec();
  }

  async updateDistrict(id: string, dto: UpdateDistrictDto): Promise<District | null> {
  return this.districtModel
    .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
    .exec();
}

  async deleteDistrict(id: string): Promise<District | null> {
    return this.districtModel.findByIdAndDelete(id).exec();
  }
}
