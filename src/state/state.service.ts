import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { State } from 'src/schemas/state.schema';
import { CreateStateDto } from 'src/dto/create-state.dto';
import { UpdateStateDto } from 'src/dto/update-state.dto';

@Injectable()
export class StateService {
  constructor(@InjectModel(State.name) private stateModel: Model<State>) {}

  // 🟢 Create
  async createState(dto: CreateStateDto): Promise<State> {
    const created = new this.stateModel(dto);
    return await created.save();
  }

  // 🔵 Read (Get All)
  async getAllStates(query: any): Promise<State[]> {
    return await this.stateModel.find(query).exec();
  }

  // 🟡 Update
  async updateState(id: string, dto: UpdateStateDto): Promise<State | null> {
    return await this.stateModel.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).exec();
  }

  // 🔴 Delete
  async deleteState(id: string): Promise<State | null> {
    return await this.stateModel.findByIdAndDelete(id).exec();
  }
}
