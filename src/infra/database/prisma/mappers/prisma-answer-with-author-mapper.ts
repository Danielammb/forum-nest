import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { AnswerWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/answer-with-author";
import {
  Answer as PrismaAnswer,
  User as PrismaUser,
} from "generated/prisma/client";

type PrismaAnswerWithAuthor = PrismaAnswer & { author: PrismaUser };

export class PrismaAnswerWithAuthorMapper {
  static toDomain(answer: PrismaAnswerWithAuthor) {
    return AnswerWithAuthor.create({
      answerId: new UniqueEntityId(answer.id),
      authorId: new UniqueEntityId(answer.authorId),
      authorName: answer.author.name,
      content: answer.content,
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt ? answer.updatedAt : undefined,
      questionId: new UniqueEntityId(answer.questionId),
    });
  }
}
