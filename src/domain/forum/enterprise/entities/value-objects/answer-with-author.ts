import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { ValueObject } from "@/core/entities/value-object";

export interface AnswerWithAuthorProps {
  answerId: UniqueEntityId;
  authorId: UniqueEntityId;
  questionId: UniqueEntityId;
  authorName: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

export class AnswerWithAuthor extends ValueObject<AnswerWithAuthorProps> {
  static create(props: AnswerWithAuthorProps) {
    return new AnswerWithAuthor(props);
  }

  get questionId() {
    return this.props.questionId;
  }

  get answerId() {
    return this.props.answerId;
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
