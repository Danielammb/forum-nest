import { beforeEach, describe, expect, it } from "vitest";
import { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import { InMemoryAnswersRepository } from "test/repositories/in-memory-answers-repository.js";
import { EditAnswerUseCase } from "./edit-answer.js";
import { makeAnswer } from "test/factories/make-answer.js";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository.js";
import { makeAnswerAttachment } from "test/factories/make-answer-attachment.js";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository.js";

let inMemoryAnswersRepository: InMemoryAnswersRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryStudentsRepository: InMemoryStudentsRepository;

let sut: EditAnswerUseCase;

describe("Edit Answer", () => {
  beforeEach(() => {
    inMemoryStudentsRepository = new InMemoryStudentsRepository();

    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryAnswersRepository = new InMemoryAnswersRepository(
      inMemoryAnswerAttachmentsRepository,
      inMemoryStudentsRepository,
    );
    sut = new EditAnswerUseCase(
      inMemoryAnswersRepository,
      inMemoryAnswerAttachmentsRepository,
    );
  });

  it("should be able to edit a answer", async () => {
    const newAnswer = makeAnswer(
      {
        authorId: new UniqueEntityId("author-1"),
        content: "content 1",
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryAnswersRepository.create(newAnswer);

    inMemoryAnswerAttachmentsRepository.items.push(
      makeAnswerAttachment({
        answerId: new UniqueEntityId("answer-1"),
        attachmentId: new UniqueEntityId("attachment-1"),
      }),
      makeAnswerAttachment({
        answerId: new UniqueEntityId("answer-1"),
        attachmentId: new UniqueEntityId("attachment-2"),
      }),
    );

    await sut.execute({
      answerId: "answer-1",
      authorId: "author-1",
      content: "content 2",
      attachmentsIds: ["attachment-1", "attachment-3"],
    });

    expect(inMemoryAnswersRepository.items[0]).toMatchObject({
      content: "content 2",
    });
    expect(
      inMemoryAnswersRepository.items[0].attachments.currentItems,
    ).toHaveLength(2);
    expect(inMemoryAnswersRepository.items[0].attachments.currentItems).toEqual(
      [
        expect.objectContaining({
          attachmentId: new UniqueEntityId("attachment-1"),
        }),
        expect.objectContaining({
          attachmentId: new UniqueEntityId("attachment-3"),
        }),
      ],
    );
    expect(inMemoryAnswerAttachmentsRepository.items).toHaveLength(2);
  });
});
