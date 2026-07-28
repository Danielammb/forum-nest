import { beforeEach, describe, expect, it } from "vitest";
import { UploadAndCreateAttachmentUseCase } from "./upload-and-create-attachment";
import { InMemoryAttachmentsRepository } from "test/repositories/in-memory-attachments";
import { AttachmentsRepository } from "../repositories/attachments-repository";
import { FakeUploader } from "test/storage/fake-uploader";

let attachmentsRepository: AttachmentsRepository;
let sut: UploadAndCreateAttachmentUseCase;
let uploader: FakeUploader;
describe("Upload and create an attachment use case", () => {
  beforeEach(() => {
    attachmentsRepository = new InMemoryAttachmentsRepository();
    uploader = new FakeUploader();
    sut = new UploadAndCreateAttachmentUseCase(attachmentsRepository, uploader);
  });

  it("should be able upload and create an attachment", async () => {
    const result = await sut.execute({
      fileName: "profile.png",
      fileType: "image/png",
      body: Buffer.from(""),
    });
    expect(result.isRight()).toBe(true);
    expect(result.value).toEqual({
      attachment: attachmentsRepository.items[0],
    });
    expect(uploader.uploads).toHaveLength(1);
  });
});
