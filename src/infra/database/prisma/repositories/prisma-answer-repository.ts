import { PaginationParams } from "@/core/repositories/pagination-params";
import { AnswersRepository } from "@/domain/forum/application/repositories/answers-repository";
import { Answer } from "@/domain/forum/enterprise/entities/answer";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { PrismaAnswerMapper } from "../mappers/prisma-answer-mapper";
import { AnswerAttachmentRepository } from "@/domain/forum/application/repositories/answer-attachment-repository";
import { AnswerWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/answer-with-author";
import { PrismaAnswerWithAuthorMapper } from "../mappers/prisma-answer-with-author-mapper";
import { DomainEvents } from "@/core/events/domain-events";

@Injectable()
export class PrismaAnswersRepository implements AnswersRepository {
  constructor(
    private prisma: PrismaService,
    private answerAttachmentsRepository: AnswerAttachmentRepository,
  ) {}
  async create(answer: Answer): Promise<void> {
    await this.prisma.answer.create({
      data: PrismaAnswerMapper.toPrisma(answer),
    });
    await this.answerAttachmentsRepository.createMany(
      answer.attachments.getItems(),
    );

    DomainEvents.dispatchEventsForAggregate(answer.id);
  }
  async delete(answer: Answer): Promise<void> {
    await this.prisma.answer.delete({
      where: {
        id: answer.id.toString(),
      },
    });
  }
  async findById(id: string): Promise<Answer | null> {
    const _answer = await this.prisma.answer.findUnique({
      where: {
        id,
      },
    });
    if (!_answer) {
      return null;
    }
    return PrismaAnswerMapper.toDomain(_answer);
  }
  async save(answer: Answer): Promise<void> {
    await Promise.all([
      this.prisma.answer.update({
        data: PrismaAnswerMapper.toPrisma(answer),
        where: {
          id: answer.id.toString(),
        },
      }),
      this.answerAttachmentsRepository.createMany(
        answer.attachments.getNewItems(),
      ),
      this.answerAttachmentsRepository.deleteMany(
        answer.attachments.getRemovedItems(),
      ),
    ]);
    DomainEvents.dispatchEventsForAggregate(answer.id);
  }
  async findManybyQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<Answer[]> {
    const _answers = await this.prisma.answer.findMany({
      orderBy: {
        createdAt: "desc",
      },
      where: {
        questionId,
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _answers.map(PrismaAnswerMapper.toDomain);
  }

  async findManybyQuestionIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<AnswerWithAuthor[]> {
    const _answers = await this.prisma.answer.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: true,
      },
      where: {
        questionId,
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _answers.map(PrismaAnswerWithAuthorMapper.toDomain);
  }
}
