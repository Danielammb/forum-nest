import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { beforeEach, describe, expect, it } from "vitest";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository.js";
import { FetchRecentQuestionCommentsUseCase } from "./fetch-question-comments.js";
import { makeQuestionComment } from "test/factories/make-question-comment.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";
import { makeStudent } from "test/factories/make-student.js";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let inMemoryStudentsRepository: InMemoryStudentsRepository;
let sut: FetchRecentQuestionCommentsUseCase;

describe("Fetch Question Comments", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryQuestionCommentsRepository = new InMemoryQuestionCommentsRepository(
      inMemoryStudentsRepository,
    );
    sut = new FetchRecentQuestionCommentsUseCase(
      inMemoryQuestionCommentsRepository,
    );
  });

  it("should be able to fetch questionComments from a question", async () => {
    const student = makeStudent();

    inMemoryStudentsRepository.items.push(student);
    await inMemoryQuestionCommentsRepository.create(
      makeQuestionComment(
        { questionId: new UniqueEntityId("question-1"), authorId: student.id },
        new UniqueEntityId("question-comment-1"),
      ),
    );

    await inMemoryQuestionCommentsRepository.create(
      makeQuestionComment(
        { questionId: new UniqueEntityId("question-2"), authorId: student.id },
        new UniqueEntityId("question-comment-2"),
      ),
    );
    const {
      value: { questionComments },
    } = await sut.execute({
      page: 1,
      questionId: "question-1",
    });

    expect(questionComments).toHaveLength(1);
    expect(questionComments[0].commentId.toString()).toEqual(
      "question-comment-1",
    );
    expect(questionComments[0].authorName).toEqual(student.name);
  });

  it("should be able to fetch paginated questionComments from a question", async () => {
    const student = makeStudent();
    inMemoryStudentsRepository.items.push(student);
    for (let i = 1; i <= 22; i++) {
      await inMemoryQuestionCommentsRepository.create(
        makeQuestionComment(
          {
            questionId: new UniqueEntityId("question-1"),
            authorId: student.id,
          },
          new UniqueEntityId(`question-comment-${i}`),
        ),
      );
    }

    const {
      value: { questionComments },
    } = await sut.execute({
      page: 2,
      questionId: "question-1",
    });

    expect(questionComments).toHaveLength(2);
    if (!!questionComments && questionComments.length > 0) {
      expect(questionComments[0].commentId.toString()).toEqual(
        "question-comment-21",
      );
      expect(questionComments[1].commentId.toString()).toEqual(
        "question-comment-22",
      );
    }
  });
});
