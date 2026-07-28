import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { QuestionAttachment } from "@/domain/forum/enterprise/entities/question-attachment";
import {
  Prisma,
  Attachment as PrismaQuestionAttachment,
} from "generated/prisma/client";

export class PrismaQuestionAttachmentMapper {
  static toDomain(questionAttachment: PrismaQuestionAttachment) {
    if (!questionAttachment.questionId) {
      throw new Error("Invalid attachment type.");
    }
    return QuestionAttachment.create(
      {
        attachmentId: new UniqueEntityId(questionAttachment.id),
        questionId: new UniqueEntityId(questionAttachment.questionId),
      },
      new UniqueEntityId(questionAttachment.id),
    );
  }

  static toPrismaUpdateMany(
    attachments: QuestionAttachment[],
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
        questionId: attachments[0].questionId.toString(),
      },
    };
  }
}
