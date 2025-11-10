import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Company } from '../schemas/company.schema';
import { CreateCompanyDto } from 'src/dto/create-company.dto';
import { UpdateCompanyDto } from 'src/dto/update-company.dto';

@Injectable()
export class CompanyService {
  constructor(
    @InjectModel(Company.name) private companyModel: Model<Company>,
  ) {}

  // CREATE
  async createCompany(companyDto: CreateCompanyDto): Promise<Company> {
    const created = new this.companyModel(companyDto);
    return await created.save();
  }

  // READ ALL
  async getAllCompanies(): Promise<Company[]> {
    return await this.companyModel.find().exec();
  }

  // UPDATE
  async updateCompany(id: string, dto: UpdateCompanyDto): Promise<Company | null> {
    return await this.companyModel
      .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
      .exec();
  }

  // DELETE
  async deleteCompany(id: string): Promise<Company | null> {
    return await this.companyModel.findByIdAndDelete(id).exec();
  }
}

