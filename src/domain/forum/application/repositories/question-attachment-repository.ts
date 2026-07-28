import type { QuestionAttachment } from "../../enterprise/entities/question-attachment.js";

export abstract class QuestionAttachmentRepository {
  abstract createMany(attachments: QuestionAttachment[]): Promise<void>;
  abstract deleteMany(attachments: QuestionAttachment[]): Promise<void>;

  abstract findManybyQuestionId(
    questionId: string,
  ): Promise<QuestionAttachment[]>;

  abstract deleteManyByQuestionId(questionId: string): Promise<void>;
}
