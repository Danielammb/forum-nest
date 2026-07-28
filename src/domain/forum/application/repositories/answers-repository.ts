import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { Answer } from "../../enterprise/entities/answer.js";
import { AnswerWithAuthor } from "../../enterprise/entities/value-objects/answer-with-author.js";

export abstract class AnswersRepository {
  abstract create(answer: Answer): Promise<void>;
  abstract delete(answer: Answer): Promise<void>;
  abstract findById(id: string): Promise<Answer | null>;
  abstract save(answer: Answer): Promise<void>;
  abstract findManybyQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<Answer[]>;
  abstract findManybyQuestionIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<AnswerWithAuthor[]>;
}
