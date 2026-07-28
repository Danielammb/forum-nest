import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { AnswerComment } from "../../enterprise/entities/answer-comment.js";
import { CommentWithAuthor } from "../../enterprise/entities/value-objects/comment-with-author.js";

export abstract class AnswerCommentsRepository {
  abstract create(answerComment: AnswerComment): Promise<void>;
  abstract findById(id: string): Promise<AnswerComment | null>;
  abstract delete(questionComment: AnswerComment): Promise<void>;
  abstract findManybyAnswerId(
    questionId: string,
    params: PaginationParams,
  ): Promise<AnswerComment[]>;
  abstract findManybyAnswerIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]>;
}
