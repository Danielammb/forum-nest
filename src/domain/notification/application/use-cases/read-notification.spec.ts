import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { beforeEach, describe, expect, it } from "vitest";
import { ReadNotificationUseCase } from "./read-notification.js";
import { makeNotification } from "test/factories/make-notification.js";
import { NotAllowedError } from "@/domain/forum/application/use-cases/errors/not-allowed-error.js";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sendNotification: ReadNotificationUseCase;

describe("Read Notification", () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sendNotification = new ReadNotificationUseCase(
      inMemoryNotificationsRepository,
    );
  });

  it("should be able to create a notification", async () => {
    const notification = makeNotification();
    await inMemoryNotificationsRepository.create(notification);
    const result = await sendNotification.execute({
      recipientId: notification.recipientId.toString(),
      notificationId: notification.id.toString(),
    });

    expect(result.isRight()).toBe(true);
    expect(inMemoryNotificationsRepository.items[0].readAt).toEqual(
      expect.any(Date),
    );
  });

  it("should not be able to read a notification from other user", async () => {
    const notification = makeNotification();

    await inMemoryNotificationsRepository.create(notification);

    const result = await sendNotification.execute({
      notificationId: notification.id.toString(),
      recipientId: "incorrect-id",
    });

    expect(result.isLeft()).toBe(true);
    expect(result.value).toBeInstanceOf(NotAllowedError);
  });
});
