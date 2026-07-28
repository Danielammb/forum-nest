import type { AnswerAttachment } from "../../enterprise/entities/answer-attachment.js";

export abstract class AnswerAttachmentRepository {
  abstract findManybyAnswerId(questionId: string): Promise<AnswerAttachment[]>;
  abstract deleteManyByAnswerId(questionId: string): Promise<void>;

  abstract createMany(attachments: AnswerAttachment[]): Promise<void>;
  abstract deleteMany(attachments: AnswerAttachment[]): Promise<void>;
}
