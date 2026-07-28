import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Notification } from "@/domain/notification/enterprise/entities/notification";
import {
  Notification as PrismaNotification,
  Prisma,
} from "generated/prisma/client";

export class PrismaNotificationMapper {
  static toDomain(notification: PrismaNotification) {
    return Notification.create(
      {
        title: notification.title,
        content: notification.content,
        recipientId: new UniqueEntityId(notification.recipientId),
        readAt: notification.readAt || undefined,
        createdAt: notification.createdAt,
      },
      new UniqueEntityId(notification.id),
    );
  }
  static toPrisma(
    notification: Notification,
  ): Prisma.NotificationUncheckedCreateInput {
    return {
      id: notification.id.toString(),
      title: notification.title,
      content: notification.content,
      recipientId: notification.recipientId.toString(),
      createdAt: notification.createdAt,
      readAt: notification.readAt,
    };
  }
}
