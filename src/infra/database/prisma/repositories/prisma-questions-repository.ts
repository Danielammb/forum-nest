import { QuestionsRepository } from "@/domain/forum/application/repositories/questions-repository";
import { PaginationParams } from "@/core/repositories/pagination-params";
import { Question } from "@/domain/forum/enterprise/entities/question";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { PrismaQuestionMapper } from "../mappers/prisma-question-mapper";
import { QuestionAttachmentRepository } from "@/domain/forum/application/repositories/question-attachment-repository";
import { QuestionDetails } from "@/domain/forum/enterprise/entities/value-objects/question-details";
import { PrismaQuestionDetailsMapper } from "../mappers/prisma-question-details-mapper";
import { DomainEvents } from "@/core/events/domain-events";
import { CacheRepository } from "@/infra/cache/cache-repository";

@Injectable()
export class PrismaQuestionsRepository implements QuestionsRepository {
  constructor(
    private prisma: PrismaService,
    private cacheRepository: CacheRepository,
    private questionAttachmentsRepository: QuestionAttachmentRepository,
  ) {}

  async create(question: Question): Promise<void> {
    await this.prisma.question.create({
      data: PrismaQuestionMapper.toPrisma(question),
    });

    await this.questionAttachmentsRepository.createMany(
      question.attachments.getItems(),
    );
    DomainEvents.dispatchEventsForAggregate(question.id);
  }
  async findBySlug(slug: string): Promise<Question | null> {
    const _question = await this.prisma.question.findUnique({
      where: {
        slug,
      },
    });
    if (!_question) {
      return null;
    }
    return PrismaQuestionMapper.toDomain(_question);
  }
  async delete(question: Question): Promise<void> {
    await this.prisma.question.delete({
      where: {
        id: question.id.toString(),
      },
    });
  }
  async findById(id: string): Promise<Question | null> {
    const _question = await this.prisma.question.findUnique({
      where: {
        id,
      },
    });
    if (!_question) {
      return null;
    }
    return PrismaQuestionMapper.toDomain(_question);
  }
  async save(question: Question): Promise<void> {
    await Promise.all([
      this.prisma.question.update({
        data: PrismaQuestionMapper.toPrisma(question),
        where: {
          id: question.id.toString(),
        },
      }),
      this.questionAttachmentsRepository.createMany(
        question.attachments.getNewItems(),
      ),
      this.questionAttachmentsRepository.deleteMany(
        question.attachments.getRemovedItems(),
      ),
      this.cacheRepository.delete(`question:${question.slug.value}:details`),
    ]);
    DomainEvents.dispatchEventsForAggregate(question.id);
  }
  async findManyRecent(params: PaginationParams): Promise<Question[]> {
    const _questions = await this.prisma.question.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _questions.map(PrismaQuestionMapper.toDomain);
  }
  async findDetailsBySlug(slug: string): Promise<QuestionDetails | null> {
    const cacheHit = await this.cacheRepository.get(`question:${slug}:details`);

    if (cacheHit) {
      const cacheData = JSON.parse(cacheHit);
      return PrismaQuestionDetailsMapper.toDomain(cacheData);
    }

    const _question = await this.prisma.question.findUnique({
      where: {
        slug,
      },
      include: {
        author: true,
        attachments: true,
      },
    });
    if (!_question) {
      return null;
    }
    await this.cacheRepository.set(
      `question:${slug}:details`,
      JSON.stringify(_question),
    );
    const questionDetails = PrismaQuestionDetailsMapper.toDomain(_question);

    return questionDetails;
  }
}
