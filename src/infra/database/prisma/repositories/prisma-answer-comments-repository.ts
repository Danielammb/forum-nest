import { PaginationParams } from "@/core/repositories/pagination-params";
import { AnswerCommentsRepository } from "@/domain/forum/application/repositories/answer-comments-repository";
import { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { PrismaAnswerCommentMapper } from "../mappers/prisma-answer-comment-mapper";
import { CommentWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/comment-with-author";
import { PrismaCommentWithAuthorMapper } from "../mappers/prisma-comment-with-author";

@Injectable()
export class PrismaAnswerCommentsRepository implements AnswerCommentsRepository {
  constructor(private prisma: PrismaService) {}
  async create(answerComment: AnswerComment): Promise<void> {
    await this.prisma.comment.create({
      data: PrismaAnswerCommentMapper.toPrisma(answerComment),
    });
  }
  async findById(id: string): Promise<AnswerComment | null> {
    const _answerComment = await this.prisma.comment.findUnique({
      where: {
        id,
      },
    });
    if (!_answerComment) {
      return null;
    }
    return PrismaAnswerCommentMapper.toDomain(_answerComment);
  }
  async delete(answerComment: AnswerComment): Promise<void> {
    await this.prisma.comment.delete({
      where: {
        id: answerComment.id.toString(),
      },
    });
  }
  async findManybyAnswerId(
    answerId: string,
    params: PaginationParams,
  ): Promise<AnswerComment[]> {
    const _answerComment = await this.prisma.comment.findMany({
      orderBy: {
        createdAt: "desc",
      },
      where: {
        answerId,
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _answerComment.map(PrismaAnswerCommentMapper.toDomain);
  }

  async findManybyAnswerIdWithAuthor(
    answerId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]> {
    const _answerComment = await this.prisma.comment.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: true,
      },
      where: {
        answerId,
      },
      take: 20,
      skip: (params.page - 1) * 20,
    });

    return _answerComment.map(PrismaCommentWithAuthorMapper.toDomain);
  }
}
