import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { QuestionComment } from "../../enterprise/entities/question-comment.js";
import { CommentWithAuthor } from "../../enterprise/entities/value-objects/comment-with-author.js";

export abstract class QuestionCommentsRepository {
  abstract create(questionComment: QuestionComment): Promise<void>;
  abstract findById(id: string): Promise<QuestionComment | null>;
  abstract delete(questionComment: QuestionComment): Promise<void>;
  abstract findManybyQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]>;
  abstract findManybyQuestionIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]>;
}
