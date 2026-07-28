import { AnswerAttachmentRepository } from "@/domain/forum/application/repositories/answer-attachment-repository";
import { AnswerAttachment } from "@/domain/forum/enterprise/entities/answer-attachment";
import { Injectable } from "@nestjs/common";
import { PrismaAnswerAttachmentMapper } from "../mappers/prisma-answer-attachment-mapper";
import { PrismaService } from "../prisma.service";

@Injectable()
export class PrismaAnswerAttachmentsRepository implements AnswerAttachmentRepository {
  constructor(private prisma: PrismaService) {}
  async findManybyAnswerId(answerId: string): Promise<AnswerAttachment[]> {
    const answerAttachments = await this.prisma.attachment.findMany({
      where: {
        answerId,
      },
    });

    return answerAttachments.map(PrismaAnswerAttachmentMapper.toDomain);
  }
  async deleteManyByAnswerId(answerId: string): Promise<void> {
    await this.prisma.attachment.deleteMany({
      where: {
        answerId,
      },
    });
  }

  async createMany(attachments: AnswerAttachment[]): Promise<void> {
    if (attachments.length !== 0) {
      await this.prisma.attachment.updateMany(
        PrismaAnswerAttachmentMapper.toPrismaUpdateMany(attachments),
      );
    }
    return;
  }
  async deleteMany(attachments: AnswerAttachment[]): Promise<void> {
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
}
