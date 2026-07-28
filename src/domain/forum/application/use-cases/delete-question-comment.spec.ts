import { beforeEach, describe, expect, it } from "vitest";
import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { DeleteQuestionCommentUseCase } from "./delete-question-comment.js";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository.js";
import { makeQuestionComment } from "test/factories/make-question-comment.js";
import { NotAllowedError } from "./errors/not-allowed-error.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: DeleteQuestionCommentUseCase;

describe("Delete Comment Question", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryQuestionCommentsRepository = new InMemoryQuestionCommentsRepository(
      inMemoryStudentsRepository,
    );
    sut = new DeleteQuestionCommentUseCase(inMemoryQuestionCommentsRepository);
  });

  it("should be able to delete a question comment", async () => {
    const newQuestion = makeQuestionComment(
      { authorId: new UniqueEntityId("author-1") },
      new UniqueEntityId("question-comment-1"),
    );

    await inMemoryQuestionCommentsRepository.create(newQuestion);

    await sut.execute({
      questionCommentId: "question-comment-1",
      authorId: "author-1",
    });

    expect(inMemoryQuestionCommentsRepository.items).toHaveLength(0);
  });

  it("should not be able to delete a question", async () => {
    const newQuestion = makeQuestionComment(
      { authorId: new UniqueEntityId("author-1") },
      new UniqueEntityId("question-comment-1"),
    );

    await inMemoryQuestionCommentsRepository.create(newQuestion);
    const result = await sut.execute({
      questionCommentId: "question-comment-1",
      authorId: "author-2",
    });
    expect(result.value).toBeInstanceOf(NotAllowedError);
  });
});
