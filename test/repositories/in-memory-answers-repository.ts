import { DomainEvents } from "@/core/events/domain-events.js";
import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { AnswerAttachmentRepository } from "@/domain/forum/application/repositories/answer-attachment-repository.js";
import type { AnswersRepository } from "@/domain/forum/application/repositories/answers-repository.js";
import type { Answer } from "@/domain/forum/enterprise/entities/answer.js";
import { InMemoryStudentsRepository } from "./in-memory-students-repository";
import { AnswerWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/answer-with-author";

export class InMemoryAnswersRepository implements AnswersRepository {
  public items: Answer[] = [];

  constructor(
    private answerAttachmentRepository: AnswerAttachmentRepository,
    private studentsRepository: InMemoryStudentsRepository,
  ) {}

  async create(answer: Answer) {
    this.items.push(answer);
    await this.answerAttachmentRepository.createMany(
      answer.attachments.getItems(),
    );
    DomainEvents.dispatchEventsForAggregate(answer.id);
  }

  async findById(id: string) {
    return this.items.find((item) => item.id.toString() === id) || null;
  }

  async delete(answer: Answer) {
    this.items = this.items.filter((item) => item.id !== answer.id);

    this.answerAttachmentRepository.deleteManyByAnswerId(answer.id.toString());
  }

  async save(answer: Answer) {
    const answerIndex = this.items.findIndex((item) => item.id === answer.id);
    await this.answerAttachmentRepository.createMany(
      answer.attachments.getNewItems(),
    );
    await this.answerAttachmentRepository.deleteMany(
      answer.attachments.getRemovedItems(),
    );
    DomainEvents.dispatchEventsForAggregate(answer.id);
    if (answerIndex >= 0) {
      this.items[answerIndex] = answer;
    }
  }

  async findManybyQuestionId(questionId: string, { page }: PaginationParams) {
    const answers = this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((page - 1) * 20, page * 20);

    return answers;
  }

  async findManybyQuestionIdWithAuthor(
    questionId: string,
    { page }: PaginationParams,
  ) {
    return this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((page - 1) * 20, page * 20)
      .map((_item) => {
        return AnswerWithAuthor.create({
          answerId: _item.id,
          content: _item.content,
          createdAt: _item.createdAt,
          updatedAt: _item.updatedAt || undefined,
          authorId: _item.authorId,
          authorName:
            this.studentsRepository.items.find((student) =>
              student.id.equals(_item.authorId),
            )?.name ?? "Unknown User",
        });
      });
  }
}
