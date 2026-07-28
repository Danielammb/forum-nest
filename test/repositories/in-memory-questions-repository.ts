import { QuestionsRepository } from "@/domain/forum/application/repositories/questions-repository";
import { DomainEvents } from "@/core/events/domain-events.js";
import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { Question } from "@/domain/forum/enterprise/entities/question.js";
import { InMemoryStudentsRepository } from "./in-memory-students-repository";
import { InMemoryQuestionAttachmentsRepository } from "./in-memory-question-attachments-repository";
import { InMemoryAttachmentsRepository } from "./in-memory-attachments";
import { QuestionDetails } from "@/domain/forum/enterprise/entities/value-objects/question-details";

export class InMemoryQuestionsRepository implements QuestionsRepository {
  public items: Question[] = [];

  constructor(
    private questionAttachmentRepository: InMemoryQuestionAttachmentsRepository,
    private attachmentsRepository: InMemoryAttachmentsRepository,
    private studentsRepository: InMemoryStudentsRepository,
  ) {}

  async create(question: Question) {
    this.items.push(question);
    await this.questionAttachmentRepository.createMany(
      question.attachments.getItems(),
    );
    DomainEvents.dispatchEventsForAggregate(question.id);
  }

  async findById(id: string) {
    return this.items.find((item) => item.id.toString() === id) || null;
  }

  async findBySlug(slug: string) {
    return this.items.find((item) => item.slug.value === slug) || null;
  }

  async delete(question: Question) {
    const itemIndex = this.items.findIndex((item) => item.id === question.id);

    if (itemIndex >= 0) {
      this.items.splice(itemIndex, 1);
    }

    this.questionAttachmentRepository.deleteManyByQuestionId(
      question.id.toString(),
    );
  }

  async save(question: Question) {
    const itemIndex = this.items.findIndex((item) => item.id === question.id);
    await this.questionAttachmentRepository.createMany(
      question.attachments.getNewItems(),
    );
    await this.questionAttachmentRepository.deleteMany(
      question.attachments.getRemovedItems(),
    );
    DomainEvents.dispatchEventsForAggregate(question.id);
    if (itemIndex >= 0) {
      this.items[itemIndex] = question;
    }
  }

  async findManyRecent({ page }: PaginationParams) {
    const questions = this.items
      .sort((a, b) => {
        return b.createdAt.getTime() - a.createdAt.getTime();
      })
      .slice((page - 1) * 20, page * 20);
    return questions;
  }

  async findDetailsBySlug(slug: string) {
    const question = this.items.find((item) => item.slug.value === slug);

    if (!question) {
      return null;
    }

    const author = this.studentsRepository.items.find((student) => {
      return student.id.toString() === question.authorId.toString();
    })!;

    if (!author) {
      throw new Error("Author does not exist");
    }

    const questionAttachments = this.questionAttachmentRepository.items.filter(
      (_item) => {
        return _item.questionId.toString() === question.id.toString();
      },
    );

    const attachments = questionAttachments?.map((_item) => {
      const attachment = this.attachmentsRepository.items.find(
        (attachment) =>
          attachment.id.toString() === _item.attachmentId.toString(),
      );

      if (!attachment) {
        throw new Error("Attachment not found");
      }

      return attachment;
    });

    return QuestionDetails.create({
      questionId: question.id,
      authorName: author.name,
      authorId: author.id,
      title: question.title,
      content: question.content,
      slug: question.slug,
      attachments: attachments,
      bestAnswerId: question.bestAnswerId || null,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt || undefined,
    });
  }
}
