import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";
import {
  Prisma,
  Comment as PrismaAnswerComment,
} from "generated/prisma/client";

export class PrismaAnswerCommentMapper {
  static toDomain(answerComment: PrismaAnswerComment) {
    if (!answerComment.answerId) {
      throw new Error("Invalid comment type.");
    }
    return AnswerComment.create(
      {
        content: answerComment.content,
        authorId: new UniqueEntityId(answerComment.authorId),
        createdAt: answerComment.createdAt,
        updatedAt: answerComment.updatedAt ? answerComment.updatedAt : null,
        answerId: new UniqueEntityId(answerComment.answerId),
      },
      new UniqueEntityId(answerComment.id),
    );
  }
  static toPrisma(
    answerComment: AnswerComment,
  ): Prisma.CommentUncheckedCreateInput {
    return {
      id: answerComment.id.toString(),
      content: answerComment.content,
      authorId: answerComment.authorId.toString(),
      createdAt: answerComment.createdAt,
      updatedAt: answerComment.updatedAt ? answerComment.updatedAt : null,
      answerId: answerComment.answerId.toString(),
    };
  }
}
