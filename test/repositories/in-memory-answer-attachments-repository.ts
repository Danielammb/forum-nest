import type { AnswerAttachmentRepository } from "@/domain/forum/application/repositories/answer-attachment-repository.js";
import type { AnswerAttachment } from "@/domain/forum/enterprise/entities/answer-attachment.js";

export class InMemoryAnswerAttachmentsRepository implements AnswerAttachmentRepository {
  public items: AnswerAttachment[] = [];

  async findManybyAnswerId(answerId: string): Promise<AnswerAttachment[]> {
    return this.items.filter((item) => item.answerId.toString() === answerId);
  }

  async deleteManyByAnswerId(answerId: string): Promise<void> {
    this.items = this.items.filter(
      (item) => item.answerId.toString() !== answerId,
    );
  }

  async createMany(attachments: AnswerAttachment[]): Promise<void> {
    this.items.push(...attachments);
  }

  async deleteMany(attachments: AnswerAttachment[]): Promise<void> {
    this.items = this.items.filter((_item) => {
      return !attachments.some(
        (_attach) => _item.id.toString() === _attach.id.toString(),
      );
    });
  }
}
