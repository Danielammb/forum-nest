import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Question } from "@/domain/forum/enterprise/entities/question";
import { Slug } from "@/domain/forum/enterprise/entities/value-objects/slug";
import { Question as PrismaQuestion, Prisma } from "generated/prisma/client";

export class PrismaQuestionMapper {
  static toDomain(question: PrismaQuestion) {
    return Question.create(
      {
        title: question.title,
        content: question.content,
        authorId: new UniqueEntityId(question.authorId),
        bestAnswerId: question.bestAnswerId
          ? new UniqueEntityId(question.bestAnswerId)
          : null,
        slug: Slug.create(question.slug),
        createdAt: question.createdAt,
        updatedAt: question.updatedAt,
      },
      new UniqueEntityId(question.id),
    );
  }
  static toPrisma(question: Question): Prisma.QuestionUncheckedCreateInput {
    return {
      id: question.id.toString(),
      title: question.title,
      content: question.content,
      authorId: question.authorId.toString(),
      bestAnswerId: question.bestAnswerId
        ? question.bestAnswerId?.toString()
        : null,
      slug: question.slug?.value,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt,
    };
  }
}
