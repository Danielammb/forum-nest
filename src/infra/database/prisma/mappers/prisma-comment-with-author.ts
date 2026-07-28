import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { CommentWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/comment-with-author";
import {
  Comment as PrismaComment,
  User as PrismaUser,
} from "generated/prisma/client";

type PrismaCommentWithAuthor = PrismaComment & { author: PrismaUser };

export class PrismaCommentWithAuthorMapper {
  static toDomain(comment: PrismaCommentWithAuthor) {
    return CommentWithAuthor.create({
      commentId: new UniqueEntityId(comment.id),
      authorId: new UniqueEntityId(comment.authorId),
      authorName: comment.author.name,
      content: comment.content,
      createdAt: comment.createdAt,
      updatedAt: comment.updatedAt ? comment.updatedAt : undefined,
    });
  }
}
