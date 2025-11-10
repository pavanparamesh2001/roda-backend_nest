import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateIssueDto } from 'src/dto/create-issue.dto';
import { UpdateIssueDto } from 'src/dto/update-issue.dto';



import { Issue } from 'src/schemas/issue.schema';

@Injectable()//Marks this class as a NestJS service that can be injected into controllers or other services.
export class IssuesService {
  constructor(
    @InjectModel(Issue.name) private issueModel: Model<Issue>,
  ) {}

  async createIssue(issueDto: CreateIssueDto): Promise<Issue> {
    const created = new this.issueModel(issueDto);//The DTO (CreateIssueDto) ensures validation (using class-validator).
    return await created.save(); //Calls createIssue() in the service to save it in MongoDB
  }

  async deleteIssue(id: string): Promise<Issue | null> {
    // ✅ Use deleteOne or findByIdAndDelete instead of deprecated findByIdAndRemove
    return await this.issueModel.findByIdAndDelete(id).exec();
  }

 async getAllIssues(query: any): Promise<{ issues: Issue[]; total: number }> {
  const { page = 1, limit = 10, search = '' } = query;
  const skip = (Number(page) - 1) * Number(limit);

  const filter = search
    ? { name: { $regex: search, $options: 'i' } }
    : {};

  const [issues, total] = await Promise.all([
    this.issueModel
      .find(filter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 })
      .exec(),
    this.issueModel.countDocuments(filter).exec(),
  ]);

  return { issues, total };
}


  async updateIssue(id: string, dto: UpdateIssueDto): Promise<Issue | null> {
    // ✅ findByIdAndUpdate is still fine; just ensure .exec() is used
    return await this.issueModel.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).exec();
  }
}

