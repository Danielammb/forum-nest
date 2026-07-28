import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository.js";
import { FetchRecentAnswerCommentsUseCase } from "./fetch-answer-comments.js";
import { makeAnswerComment } from "test/factories/make-answer-comment.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";
import { makeStudent } from "test/factories/make-student.js";

let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let sut: FetchRecentAnswerCommentsUseCase;
let inMemoryStudentsRepository: InMemoryStudentsRepository;

describe("Fetch Answer Comments", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository(
      inMemoryStudentsRepository,
    );
    sut = new FetchRecentAnswerCommentsUseCase(
      inMemoryAnswerCommentsRepository,
    );
  });

  it("should be able to fetch answerComments from a answer", async () => {
    const student = makeStudent();

    inMemoryStudentsRepository.items.push(student);
    await inMemoryAnswerCommentsRepository.create(
      makeAnswerComment(
        { answerId: new UniqueEntityId("answer-1"), authorId: student.id },
        new UniqueEntityId("answer-comment-1"),
      ),
    );

    await inMemoryAnswerCommentsRepository.create(
      makeAnswerComment(
        { answerId: new UniqueEntityId("answer-2"), authorId: student.id },
        new UniqueEntityId("answer-comment-2"),
      ),
    );
    const {
      value: { answerComments },
    } = await sut.execute({
      page: 1,
      answerId: "answer-1",
    });

    expect(answerComments).toHaveLength(1);
    expect(answerComments[0].commentId.toString()).toEqual("answer-comment-1");
    expect(answerComments[0].authorName).toEqual(student.name);
  });

  it("should be able to fetch paginated answerComments from a answer", async () => {
    const student = makeStudent();

    inMemoryStudentsRepository.items.push(student);
    for (let i = 1; i <= 22; i++) {
      await inMemoryAnswerCommentsRepository.create(
        makeAnswerComment(
          { answerId: new UniqueEntityId("answer-1"), authorId: student.id },
          new UniqueEntityId(`answer-comment-${i}`),
        ),
      );
    }

    const {
      value: { answerComments },
    } = await sut.execute({
      page: 2,
      answerId: "answer-1",
    });

    expect(answerComments).toHaveLength(2);
    if (!!answerComments && answerComments.length > 0) {
      expect(answerComments[0].commentId.toString()).toEqual(
        "answer-comment-21",
      );
      expect(answerComments[1].commentId.toString()).toEqual(
        "answer-comment-22",
      );
    }
  });
});
