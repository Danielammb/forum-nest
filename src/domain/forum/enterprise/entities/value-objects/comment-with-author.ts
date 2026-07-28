import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { ValueObject } from "@/core/entities/value-object";

export interface CommentWithAuthorProps {
  commentId: UniqueEntityId;
  authorId: UniqueEntityId;
  authorName: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class CommentWithAuthor extends ValueObject<CommentWithAuthorProps> {
  static create(props: CommentWithAuthorProps) {
    return new CommentWithAuthor(props);
  }

  get commentId() {
    return this.props.commentId;
  }

  get authorName() {
    return this.props.authorName;
  }

  get authorId() {
    return this.props.authorId;
  }

  get content() {
    return this.props.content;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }
}
