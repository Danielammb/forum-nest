import { right, type Either } from "@/core/either.js";
import { QuestionCommentsRepository } from "../repositories/question-comments-repository.js";
import { Injectable } from "@nestjs/common";
import { CommentWithAuthor } from "../../enterprise/entities/value-objects/comment-with-author.js";

interface FetchRecentQuestionCommentsUseCaseRequest {
  page: number;
  questionId: string;
}

type FetchRecentQuestionCommentsUseCaseResponse = Either<
  void,
  {
    questionComments: CommentWithAuthor[];
  }
>;
@Injectable()
export class FetchRecentQuestionCommentsUseCase {
  constructor(private questionCommentsRepository: QuestionCommentsRepository) {}

  async execute({
    page,
    questionId,
  }: FetchRecentQuestionCommentsUseCaseRequest): Promise<FetchRecentQuestionCommentsUseCaseResponse> {
    const questionComments =
      await this.questionCommentsRepository.findManybyQuestionIdWithAuthor(
        questionId,
        {
          page,
        },
      );

    return right({
      questionComments,
    });
  }
}
