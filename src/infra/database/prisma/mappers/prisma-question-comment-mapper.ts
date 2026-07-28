import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment";
import {
  Prisma,
  Comment as PrismaQuestionComment,
} from "generated/prisma/client";

export class PrismaQuestionCommentMapper {
  static toDomain(questionComment: PrismaQuestionComment) {
    if (!questionComment.questionId) {
      throw new Error("Invalid comment type.");
    }
    return QuestionComment.create(
      {
        content: questionComment.content,
        authorId: new UniqueEntityId(questionComment.authorId),
        createdAt: questionComment.createdAt,
        updatedAt: questionComment.updatedAt ? questionComment.updatedAt : null,
        questionId: new UniqueEntityId(questionComment.questionId),
      },
      new UniqueEntityId(questionComment.id),
    );
  }
  static toPrisma(
    questionComment: QuestionComment,
  ): Prisma.CommentUncheckedCreateInput {
    return {
      id: questionComment.id.toString(),
      content: questionComment.content,
      authorId: questionComment.authorId.toString(),
      createdAt: questionComment.createdAt,
      updatedAt: questionComment.updatedAt ? questionComment.updatedAt : null,
      questionId: questionComment.questionId.toString(),
    };
  }
}
