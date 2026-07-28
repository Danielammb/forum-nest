import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Answer } from "@/domain/forum/enterprise/entities/answer";
import { Prisma, Answer as PrismaAnswer } from "generated/prisma/client";

export class PrismaAnswerMapper {
  static toDomain(answer: PrismaAnswer) {
    return Answer.create(
      {
        content: answer.content,
        authorId: new UniqueEntityId(answer.authorId),
        createdAt: answer.createdAt,
        updatedAt: answer.updatedAt ? answer.updatedAt : null,
        questionId: new UniqueEntityId(answer.questionId),
      },
      new UniqueEntityId(answer.id),
    );
  }
  static toPrisma(answer: Answer): Prisma.AnswerUncheckedCreateInput {
    return {
      id: answer.id.toString(),
      content: answer.content,
      authorId: answer.authorId?.toString(),
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt ? answer.updatedAt : null,
      questionId: answer.questionId?.toString(),
    };
  }
}
