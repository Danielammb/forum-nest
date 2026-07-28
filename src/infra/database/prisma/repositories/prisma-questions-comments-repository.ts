import { PaginationParams } from "@/core/repositories/pagination-params";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { QuestionCommentsRepository } from "@/domain/forum/application/repositories/question-comments-repository";
import { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment";
import { PrismaQuestionCommentMapper } from "../mappers/prisma-question-comment-mapper";
import { CommentWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/comment-with-author";
import { PrismaCommentWithAuthorMapper } from "../mappers/prisma-comment-with-author";

@Injectable()
export class PrismaQuestionCommentsRepository implements QuestionCommentsRepository {
  constructor(private prisma: PrismaService) {}
  async create(questionComment: QuestionComment): Promise<void> {
    await this.prisma.comment.create({
      data: PrismaQuestionCommentMapper.toPrisma(questionComment),
    });
  }
  async findById(id: string): Promise<QuestionComment | null> {
    const _questionComment = await this.prisma.comment.findUnique({
      where: {
        id,
      },
    });
    if (!_questionComment) {
      return null;
    }
    return PrismaQuestionCommentMapper.toDomain(_questionComment);
  }
  async delete(questionComment: QuestionComment): Promise<void> {
    await this.prisma.comment.delete({
      where: {
        id: questionComment.id.toString(),
      },
    });
  }
  async findManybyQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]> {
    const _questionComment = await this.prisma.comment.findMany({
      orderBy: {
        createdAt: "desc",
      },
      where: {
        questionId,
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _questionComment.map(PrismaQuestionCommentMapper.toDomain);
  }

  async findManybyQuestionIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]> {
    const _questionComment = await this.prisma.comment.findMany({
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

    return _questionComment.map(PrismaCommentWithAuthorMapper.toDomain);
  }
}
