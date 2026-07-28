import type { QuestionAttachmentRepository } from "@/domain/forum/application/repositories/question-attachment-repository.js";
import type { QuestionAttachment } from "@/domain/forum/enterprise/entities/question-attachment.js";

export class InMemoryQuestionAttachmentsRepository implements QuestionAttachmentRepository {
  public items: QuestionAttachment[] = [];

  async createMany(attachments: QuestionAttachment[]): Promise<void> {
    this.items.push(...attachments);
  }

  async deleteMany(attachments: QuestionAttachment[]): Promise<void> {
    this.items = this.items.filter((_item) => {
      return !attachments.some(
        (_attach) => _item.id.toString() === _attach.id.toString(),
      );
    });
  }

  async findManybyQuestionId(
    questionId: string,
  ): Promise<QuestionAttachment[]> {
    return this.items.filter(
      (item) => item.questionId.toString() === questionId,
    );
  }

  async deleteManyByQuestionId(questionId: string): Promise<void> {
    this.items = this.items.filter(
      (item) => item.questionId.toString() !== questionId,
    );
  }
}
