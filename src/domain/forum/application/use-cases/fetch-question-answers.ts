import { right, type Either } from "@/core/either.js";
import type { Answer } from "../../enterprise/entities/answer.js";
import { AnswersRepository } from "../repositories/answers-repository.js";
import { Injectable } from "@nestjs/common";
import { AnswerWithAuthor } from "../../enterprise/entities/value-objects/answer-with-author.js";

interface FetchRecentAnswersUseCaseRequest {
  page: number;
  questionId: string;
}

type FetchRecentAnswersUseCaseResponse = Either<
  void,
  {
    answers: AnswerWithAuthor[];
  }
>;

@Injectable()
export class FetchRecentAnswersUseCase {
  constructor(private answersRepository: AnswersRepository) {}

  async execute({
    page,
    questionId,
  }: FetchRecentAnswersUseCaseRequest): Promise<FetchRecentAnswersUseCaseResponse> {
    const answers = await this.answersRepository.findManybyQuestionIdWithAuthor(
      questionId,
      {
        page,
      },
    );

    return right({
      answers,
    });
  }
}
