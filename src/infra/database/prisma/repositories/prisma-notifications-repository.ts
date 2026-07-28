import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Notification } from "@/domain/notification/enterprise/entities/notification";
import { NotificationsRepository } from "@/domain/notification/application/repositories/notifications-repository";
import { PrismaNotificationMapper } from "../mappers/prisma-notification-mapper";

@Injectable()
export class PrismaNotificationsRepository implements NotificationsRepository {
  constructor(private prisma: PrismaService) {}
  async create(notification: Notification): Promise<void> {
    await this.prisma.notification.create({
      data: PrismaNotificationMapper.toPrisma(notification),
    });
  }

  async findById(id: string): Promise<Notification | null> {
    const _notification = await this.prisma.notification.findUnique({
      where: {
        id,
      },
    });
    if (!_notification) {
      return null;
    }
    return PrismaNotificationMapper.toDomain(_notification);
  }
  async save(notification: Notification): Promise<void> {
    await this.prisma.notification.update({
      data: PrismaNotificationMapper.toPrisma(notification),
      where: {
        id: notification.id.toString(),
      },
    });
  }
}
