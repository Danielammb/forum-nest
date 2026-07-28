import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Attachment } from "@/domain/forum/enterprise/entities/attachment";
import { QuestionDetails } from "@/domain/forum/enterprise/entities/value-objects/question-details";
import { Slug } from "@/domain/forum/enterprise/entities/value-objects/slug";
import {
  Question as PrismaQuestion,
  User as PrismaUser,
  Attachment as PrismaAttachment,
} from "generated/prisma/client";
import { PrismaAttachmentMapper } from "./prisma-attachment-mapper";

type PrismaQuestionDetails = PrismaQuestion & {
  author: PrismaUser;
  attachments: PrismaAttachment[];
};

export class PrismaQuestionDetailsMapper {
  static toDomain(question: PrismaQuestionDetails) {
    return QuestionDetails.create({
      questionId: new UniqueEntityId(question.id),
      authorId: new UniqueEntityId(question.authorId),
      authorName: question.author.name,
      content: question.content,
      title: question.title,
      slug: Slug.create(question.slug),
      attachments: question.attachments.map(PrismaAttachmentMapper.toDomain),
      bestAnswerId:
        question.bestAnswerId !== null
          ? new UniqueEntityId(question.bestAnswerId)
          : null,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt ? question.updatedAt : undefined,
    });
  }
}
