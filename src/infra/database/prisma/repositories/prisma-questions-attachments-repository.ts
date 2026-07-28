import { QuestionAttachmentRepository } from "@/domain/forum/application/repositories/question-attachment-repository";
import { QuestionAttachment } from "@/domain/forum/enterprise/entities/question-attachment";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { PrismaQuestionAttachmentMapper } from "../mappers/prisma-question-attachment-mapper";

@Injectable()
export class PrismaQuestionAttachmentsRepository implements QuestionAttachmentRepository {
  constructor(private prisma: PrismaService) {}
  async createMany(attachments: QuestionAttachment[]): Promise<void> {
    if (attachments.length !== 0) {
      await this.prisma.attachment.updateMany(
        PrismaQuestionAttachmentMapper.toPrismaUpdateMany(attachments),
      );
    }
    return;
  }
  async deleteMany(attachments: QuestionAttachment[]): Promise<void> {
    if (attachments.length !== 0) {
      await this.prisma.attachment.deleteMany({
        where: {
          id: {
            in: attachments.map((attachment) => attachment.id.toString()),
          },
        },
      });
    }
    return;
  }
  async findManybyQuestionId(
    questionId: string,
  ): Promise<QuestionAttachment[]> {
    const questionAttachments = await this.prisma.attachment.findMany({
      where: {
        questionId,
      },
    });

    return questionAttachments.map(PrismaQuestionAttachmentMapper.toDomain);
  }
  async deleteManyByQuestionId(questionId: string): Promise<void> {
    await this.prisma.attachment.deleteMany({
      where: {
        questionId,
      },
    });
  }
}
