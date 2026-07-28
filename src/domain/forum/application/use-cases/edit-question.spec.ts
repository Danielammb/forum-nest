import { InMemoryQuestionsRepository } from "test/repositories/in-memory-questions-repository.js";
import { beforeEach, describe, expect, it } from "vitest";
import { makeQuestion } from "test/factories/make-question.js";
import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { EditQuestionUseCase } from "./edit-question.js";
import { InMemoryQuestionAttachmentsRepository } from "test/repositories/in-memory-question-attachments-repository.js";
import { makeQuestionAttachment } from "test/factories/make-question-attachment.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";
import { InMemoryAttachmentsRepository } from "test/repositories/in-memory-attachments.js";

let inMemoryStudentsRepository: InMemoryStudentsRepository;
let inMemoryAttachmentsRepository: InMemoryAttachmentsRepository;

let inMemoryQuestionsRepository: InMemoryQuestionsRepository;
let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let sut: EditQuestionUseCase;

describe("Edit Question", () => {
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
    sut = new EditQuestionUseCase(
      inMemoryQuestionsRepository,
      inMemoryQuestionAttachmentsRepository,
    );
  });

  it("should be able to edit a question", async () => {
    const newQuestion = makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
        title: "title 1",
        content: "content 1",
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryQuestionsRepository.create(newQuestion);

    inMemoryQuestionAttachmentsRepository.items.push(
      makeQuestionAttachment({
        questionId: new UniqueEntityId("question-1"),
        attachmentId: new UniqueEntityId("attachment-1"),
      }),
      makeQuestionAttachment({
        questionId: new UniqueEntityId("question-1"),
        attachmentId: new UniqueEntityId("attachment-2"),
      }),
    );

    await sut.execute({
      questionId: "question-1",
      authorId: "author-1",
      title: "title 2",
      content: "content 2",
      attachmentsIds: ["attachment-1", "attachment-3"],
    });

    expect(inMemoryQuestionsRepository.items[0]).toMatchObject({
      title: "title 2",
      content: "content 2",
    });
    expect(
      inMemoryQuestionsRepository.items[0].attachments.currentItems,
    ).toHaveLength(2);
    expect(
      inMemoryQuestionsRepository.items[0].attachments.currentItems,
    ).toEqual([
      expect.objectContaining({
        attachmentId: new UniqueEntityId("attachment-1"),
      }),
      expect.objectContaining({
        attachmentId: new UniqueEntityId("attachment-3"),
      }),
    ]);
  });

  it("should sync attachments when question is edited", async () => {
    const newQuestion = makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
        title: "title 1",
        content: "content 1",
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryQuestionsRepository.create(newQuestion);

    inMemoryQuestionAttachmentsRepository.items.push(
      makeQuestionAttachment({
        questionId: new UniqueEntityId("question-1"),
        attachmentId: new UniqueEntityId("attachment-1"),
      }),
      makeQuestionAttachment({
        questionId: new UniqueEntityId("question-1"),
        attachmentId: new UniqueEntityId("attachment-2"),
      }),
    );

    await sut.execute({
      questionId: "question-1",
      authorId: "author-1",
      title: "title 2",
      content: "content 2",
      attachmentsIds: ["attachment-1", "attachment-3"],
    });

    expect(inMemoryQuestionsRepository.items[0]).toMatchObject({
      title: "title 2",
      content: "content 2",
    });
    expect(
      inMemoryQuestionsRepository.items[0].attachments.currentItems,
    ).toHaveLength(2);
    expect(
      inMemoryQuestionsRepository.items[0].attachments.currentItems,
    ).toEqual([
      expect.objectContaining({
        attachmentId: new UniqueEntityId("attachment-1"),
      }),
      expect.objectContaining({
        attachmentId: new UniqueEntityId("attachment-3"),
      }),
    ]);
    expect(inMemoryQuestionAttachmentsRepository.items).toHaveLength(2);
  });
});
