import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository.js";
import { beforeEach, describe, expect, it } from "vitest";
import { FetchRecentQuestionsUseCase } from "./fetch-recent-questions.js";
import { makeQuestion } from "test/factories/make-question.js";
import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";
import { InMemoryAttachmentsRepository } from "test/repositories/in-memory-attachments.js";

let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryAttachmentsRepository: InMemoryAttachmentsRepository;
let sut: FetchRecentQuestionsUseCase;

describe("Fetch Recent Questions", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryAttachmentsRepository = new InMemoryAttachmentsRepository();
    inMemoryQuestionAttachmentsRepository =
      new InMemoryQuestionAttachmentsRepository();
    inMemoryQuestionsRepository = new InMemoryQuestionsRepository(
      inMemoryQuestionAttachmentsRepository,
      inMemoryAttachmentsRepository,
      inMemoryStudentsRepository,
    );
    sut = new FetchRecentQuestionsUseCase(inMemoryQuestionsRepository);
  });

  it("should be able to fetch recent questions", async () => {
    const newQuestion = makeQuestion({}, new UniqueEntityId("question-1"));

    await inMemoryQuestionsRepository.create(newQuestion);

    const {
      value: { questions },
    } = await sut.execute({
      page: 1,
    });

    expect(questions).toHaveLength(1);
    expect(questions[0].id.toString()).toEqual("question-1");
  });

  it("should be able to fetch paginated recent questions", async () => {
    const createdAt = new Date();
    for (let i = 1; i <= 22; i++) {
      await inMemoryQuestionsRepository.create(
        makeQuestion({ createdAt }, new UniqueEntityId(`question-${i}`)),
      );
    }

    const {
      value: { questions },
    } = await sut.execute({
      page: 2,
    });

    expect(questions).toHaveLength(2);
    expect(questions[0]?.id.toString()).toEqual("question-21");
    expect(questions[1]?.id.toString()).toEqual("question-22");
  });
});
