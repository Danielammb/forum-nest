import { left, right, type Either } from "@/core/either.js";
import { AnswersRepository } from "../repositories/answers-repository.js";
import { ResourceNotFoundError } from "./errors/resource-not-found-error.js";
import { NotAllowedError } from "./errors/not-allowed-error.js";
import { Injectable } from "@nestjs/common";

interface DeleteAnswerUseCaseRequest {
  answerId: string;
  authorId: string;
}

type DeleteAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  null
>;

@Injectable()
export class DeleteAnswerUseCase {
  constructor(private answersRepository: AnswersRepository) {}

  async execute({
    answerId,
    authorId,
  }: DeleteAnswerUseCaseRequest): Promise<DeleteAnswerUseCaseResponse> {
    const Answer = await this.answersRepository.findById(answerId);

    if (!Answer) {
      return left(new ResourceNotFoundError());
    }

    if (authorId !== Answer.authorId.toString()) {
      return left(new NotAllowedError());
    }

    await this.answersRepository.delete(Answer);

    return right(null);
  }
}
