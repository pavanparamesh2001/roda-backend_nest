import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Case } from 'src/schemas/case.schema';
import { CreateCaseDto } from 'src/dto/create-case.dto';
import { UpdateCaseDto } from 'src/dto/update-case.dto';

@Injectable()
export class CaseService {
  constructor(@InjectModel(Case.name) private readonly caseModel: Model<Case>) {}

  /** CREATE CASE */
  async createCase(dto: CreateCaseDto): Promise<Case> {
    // Generate Case ID like RDA25110827576 (RDA + YYMMDD + random 5 digits)
    const datePart = new Date()
      .toISOString()
      .slice(2, 10) // 25-11-08
      .replace(/-/g, '');
    const randomPart = Math.floor(10000 + Math.random() * 90000);
    const caseId = `RDA${datePart}${randomPart}`;

    const created = new this.caseModel({ ...dto, caseId });
    return await created.save();
  }

  /** ✅ GET ALL CASES WITH FILTERS + PAGINATION */
  async getAllCases(query: any): Promise<{ cases: Case[]; total: number }> {
    const {
      caseId,
      vehicleNo,
      policyNumber,
      contactNumber,
      startDate,
      endDate,
      page = 1,
      limit = 10,
    } = query;

    const filter: any = {};

    if (caseId) {
      filter.caseId = { $regex: caseId, $options: 'i' };
    }

    if (vehicleNo) {
      filter.vehicleNo = { $regex: vehicleNo, $options: 'i' };
    }

    if (policyNumber) {
      filter.policyNumber = { $regex: policyNumber, $options: 'i' };
    }

    if (contactNumber) {
      filter.primaryContactNumber = { $regex: contactNumber, $options: 'i' };
    }

    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(new Date(endDate).setHours(23, 59, 59, 999)),
      };
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [cases, total] = await Promise.all([
      this.caseModel
        .find(filter)
        .populate('company', 'name')
        .populate('issue', 'name')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .exec(),
      this.caseModel.countDocuments(filter),
    ]);

    return { cases, total };
  }

  /** GET CASE BY ID */
  async getCaseById(id: string): Promise<Case> {
    const caseData = await this.caseModel
      .findById(id)
      .populate('company', 'name')
      .populate('issue', 'name')
      .exec();

    if (!caseData) {
      throw new NotFoundException(`Case with ID ${id} not found`);
    }

    return caseData;
  }

  /** UPDATE CASE */
  async updateCase(id: string, dto: UpdateCaseDto): Promise<Case> {
    const updated = await this.caseModel
      .findByIdAndUpdate(id, dto, { new: true, runValidators: true })
      .exec();

    if (!updated) {
      throw new NotFoundException(`Case with ID ${id} not found`);
    }

    return updated;
  }

  /** DELETE CASE */
  async deleteCase(id: string): Promise<void> {
    const deleted = await this.caseModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException(`Case with ID ${id} not found`);
    }
  }
}



