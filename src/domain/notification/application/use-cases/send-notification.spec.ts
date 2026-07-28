import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { beforeEach, describe, expect, it } from "vitest";
import { SendNotificationUseCase } from "./send-notification.js";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sendNotification: SendNotificationUseCase;

describe("Send Notification", () => {
  beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sendNotification = new SendNotificationUseCase(
      inMemoryNotificationsRepository,
    );
  });

  it("should be able to create a notification", async () => {
    const result = await sendNotification.execute({
      recipientId: "1",
      title: "Nova notificacao",
      content: "Conteúdo da notificacao",
    });

    expect(result.value).toBeTruthy();
  });
});
