import { right, type Either } from "@/core/either.js";
import { AnswerCommentsRepository } from "../repositories/answer-comments-repository.js";
import { Injectable } from "@nestjs/common";
import { CommentWithAuthor } from "../../enterprise/entities/value-objects/comment-with-author.js";

interface FetchRecentAnswerCommentsUseCaseRequest {
  page: number;
  answerId: string;
}

type FetchRecentAnswerCommentsUseCaseResponse = Either<
  void,
  {
    answerComments: CommentWithAuthor[];
  }
>;
@Injectable()
export class FetchRecentAnswerCommentsUseCase {
  constructor(private answerCommentsRepository: AnswerCommentsRepository) {}

  async execute({
    page,
    answerId,
  }: FetchRecentAnswerCommentsUseCaseRequest): Promise<FetchRecentAnswerCommentsUseCaseResponse> {
    const answerComments =
      await this.answerCommentsRepository.findManybyAnswerIdWithAuthor(
        answerId,
        {
          page,
        },
      );

    return right({
      answerComments,
    });
  }
}
