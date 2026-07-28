import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Attachment } from "@/domain/forum/enterprise/entities/attachment";
import {
  Prisma,
  Attachment as PrismaAttachment,
} from "generated/prisma/client";

export class PrismaAttachmentMapper {
  static toDomain(attachment: PrismaAttachment): Attachment {
    return Attachment.create(
      {
        title: attachment.title,
        url: attachment.url,
      },
      new UniqueEntityId(attachment.id),
    );
  }
  static toPrisma(
    attachment: Attachment,
  ): Prisma.AttachmentUncheckedCreateInput {
    return {
      title: attachment.title,
      url: attachment.url,
      id: attachment.id.toString(),
    };
  }
}
