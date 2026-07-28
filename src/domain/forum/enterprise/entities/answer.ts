import type { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import type { Optional } from "@/core/types/optional.js";
import { AnswerAttachmentList } from "./answer-attachment-list.js";
import { AnswerCreatedEvent } from "../events/answer-created-event.js";
import { AggregateRoot } from "@/core/entities/aggregate-root.js";

export interface AnswerProps {
  content: string;
  authorId: UniqueEntityId;
  questionId: UniqueEntityId;
  createdAt: Date;
  updatedAt?: Date | null;
  attachments: AnswerAttachmentList;
}

export class Answer extends AggregateRoot<AnswerProps> {
  get content() {
    return this.props.content;
  }
  static create(
    props: Optional<AnswerProps, "createdAt" | "attachments">,
    id?: UniqueEntityId,
  ) {
    const answer = new Answer(
      {
        ...props,
        createdAt: props.createdAt ?? new Date(),
        attachments: props.attachments ?? new AnswerAttachmentList(),
      },
      id,
    );
    const isNewAnswer = !id;
    if (isNewAnswer) {
      answer.addDomainEvent(new AnswerCreatedEvent(answer));
    }
    return answer;
  }
  get authorId() {
    return this.props.authorId;
  }

  get attachments() {
    return this.props.attachments;
  }

  set attachments(attachments: AnswerAttachmentList) {
    this.props.attachments = attachments;
    this.touch();
  }

  get questionId() {
    return this.props.questionId;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  get excerpt() {
    return this.props.content.substring(0, 120).trimEnd() + "...";
  }

  set content(content: string) {
    this.props.content = content;
    this.touch();
  }

  private touch() {
    this.props.updatedAt = new Date();
  }
}
