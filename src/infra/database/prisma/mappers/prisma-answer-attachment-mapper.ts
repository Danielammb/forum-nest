import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { AnswerAttachment } from "@/domain/forum/enterprise/entities/answer-attachment";
import {
  Prisma,
  Attachment as PrismaAnswerAttachment,
} from "generated/prisma/client";

export class PrismaAnswerAttachmentMapper {
  static toDomain(answerAttachment: PrismaAnswerAttachment) {
    if (!answerAttachment.answerId) {
      throw new Error("Invalid attachment type.");
    }
    return AnswerAttachment.create(
      {
        attachmentId: new UniqueEntityId(answerAttachment.id),
        answerId: new UniqueEntityId(answerAttachment.answerId),
      },
      new UniqueEntityId(answerAttachment.id),
    );
  }

  static toPrismaUpdateMany(
    attachments: AnswerAttachment[],
  ): Prisma.AttachmentUpdateManyArgs {
    return {
      where: {
        id: {
          in: attachments.map((attachment) =>
            attachment.attachmentId.toString(),
          ),
        },
      },
      data: {
        answerId: attachments[0].answerId.toString(),
      },
    };
  }
}
