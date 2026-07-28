import { beforeEach, describe, expect, it } from "vitest";
import { AnswerQuestionUseCase } from "./answer-question";
import type { AnswersRepository } from "../repositories/answers-repository";
import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository.js";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository";

let answerQuestion: AnswerQuestionUseCase;
let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryAnswersRepository: AnswersRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
describe("Answer question", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryAnswersRepository = new InMemoryAnswersRepository(
      inMemoryAnswerAttachmentsRepository,
      inMemoryStudentsRepository,
    );
    answerQuestion = new AnswerQuestionUseCase(inMemoryAnswersRepository);
  });
  it("should be able to create an answer", async () => {
    const result = await answerQuestion.execute({
      questionId: "1",
      authorId: "1",
      content: "Nova resposta",
      attachmentsIds: [],
    });

    expect(result.value.answer.content).toEqual("Nova resposta");
  });

  it("it should persist attachments when it creates a new answer", async () => {
    const {
      value: { answer },
    } = await answerQuestion.execute({
      questionId: "1",
      authorId: "1",
      content: "Nova resposta",
      attachmentsIds: ["1", "2"],
    });

    expect(answer.id).toBeTruthy();
    expect(inMemoryAnswerAttachmentsRepository.items).toHaveLength(2);
  });
});
