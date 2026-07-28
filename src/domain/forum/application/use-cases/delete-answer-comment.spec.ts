import { beforeEach, describe, expect, it } from "vitest";
import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository.js";
import { DeleteAnswerCommentUseCase } from "./delete-answer-comment.js";
import { makeAnswerComment } from "test/factories/make-answer-comment.js";
import { NotAllowedError } from "./errors/not-allowed-error.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: DeleteAnswerCommentUseCase;

describe("Delete Comment Answer", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();

    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository(
      inMemoryStudentsRepository,
    );
    sut = new DeleteAnswerCommentUseCase(inMemoryAnswerCommentsRepository);
  });

  it("should be able to delete a answer comment", async () => {
    const newAnswer = makeAnswerComment(
      { authorId: new UniqueEntityId("author-1") },
      new UniqueEntityId("answer-comment-1"),
    );

    await inMemoryAnswerCommentsRepository.create(newAnswer);

    await sut.execute({
      answerCommentId: "answer-comment-1",
      authorId: "author-1",
    });

    expect(inMemoryAnswerCommentsRepository.items).toHaveLength(0);
  });

  it("should not be able to delete a answer comment", async () => {
    const newAnswer = makeAnswerComment(
      { authorId: new UniqueEntityId("author-1") },
      new UniqueEntityId("answer-comment-1"),
    );

    await inMemoryAnswerCommentsRepository.create(newAnswer);
    const result = await sut.execute({
      answerCommentId: "answer-comment-1",
      authorId: "author-2",
    });
    expect(result.value).toBeInstanceOf(NotAllowedError);
  });
});
