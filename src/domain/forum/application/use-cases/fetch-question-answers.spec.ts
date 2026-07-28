import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { beforeEach, describe, expect, it } from "vitest";
import { makeAnswer } from "test/factories/make-answer.js";
import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository.js";
import { FetchRecentAnswersUseCase } from "./fetch-question-answers.js";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";
import { makeStudent } from "test/factories/make-student.js";

let inMemoryAnswersRepository: InMemoryAnswersRepository;
let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;

let sut: FetchRecentAnswersUseCase;

describe("Fetch Question Answers", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryAnswersRepository = new InMemoryAnswersRepository(
      inMemoryAnswerAttachmentsRepository,
      inMemoryStudentsRepository,
    );
    sut = new FetchRecentAnswersUseCase(inMemoryAnswersRepository);
  });

  it("should be able to fetch answers from a question", async () => {
    const student = makeStudent();

    inMemoryStudentsRepository.items.push(student);
    await inMemoryAnswersRepository.create(
      makeAnswer(
        { questionId: new UniqueEntityId("question-1"), authorId: student.id },
        new UniqueEntityId("answer-1"),
      ),
    );

    await inMemoryAnswersRepository.create(
      makeAnswer(
        { questionId: new UniqueEntityId("question-2"), authorId: student.id },
        new UniqueEntityId("answer-2"),
      ),
    );

    const {
      value: { answers },
    } = await sut.execute({
      page: 1,
      questionId: "question-1",
    });

    expect(answers).toHaveLength(1);
    expect(answers[0].authorName).toEqual(student.name);
    expect(answers[0].answerId.toString()).toEqual("answer-1");
  });

  it("should be able to fetch paginated answers from a question", async () => {
    const student = makeStudent();

    inMemoryStudentsRepository.items.push(student);
    for (let i = 1; i <= 22; i++) {
      await inMemoryAnswersRepository.create(
        makeAnswer(
          {
            questionId: new UniqueEntityId("question-1"),
            authorId: student.id,
          },
          new UniqueEntityId(`answer-${i}`),
        ),
      );
    }

    const {
      value: { answers },
    } = await sut.execute({
      page: 2,
      questionId: "question-1",
    });

    expect(answers).toHaveLength(2);
    if (!!answers && answers.length > 0) {
      expect(answers[0].answerId.toString()).toEqual("answer-21");
      expect(answers[1].answerId.toString()).toEqual("answer-22");
    }
  });
});
