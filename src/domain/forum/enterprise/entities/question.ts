import type { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import type { Optional } from "@/core/types/optional.js";
import { Slug } from "./value-objects/slug.js";
import { QuestionAttachmentList } from "./question-attachment-list.js";
import { QuestionBestQuestionChosenEvent } from "../events/question-best-answer-chosen-event.js";
import { AggregateRoot } from "@/core/entities/aggregate-root.js";

export interface QuestionProps {
  title: string;
  content: string;
  slug: Slug;
  authorId: UniqueEntityId;
  bestAnswerId?: UniqueEntityId | undefined | null;
  createdAt: Date;
  updatedAt?: Date | null;
  attachments: QuestionAttachmentList;
}

export class Question extends AggregateRoot<QuestionProps> {
  get content() {
    return this.props.content;
  }
  static create(
    props: Optional<QuestionProps, "createdAt" | "slug" | "attachments">,
    id?: UniqueEntityId,
  ) {
    const question = new Question(
      {
        ...props,
        slug: props.slug ?? Slug.createFromText(props.title),
        createdAt: props.createdAt ?? new Date(),
        attachments: props.attachments ?? new QuestionAttachmentList(),
      },
      id,
    );
    return question;
  }

  get attachments() {
    return this.props.attachments;
  }

  get title() {
    return this.props.title;
  }

  get slug() {
    return this.props.slug;
  }

  get authorId() {
    return this.props.authorId;
  }

  get bestAnswerId() {
    return this.props.bestAnswerId ?? undefined;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get updatedAt() {
    return this.props.updatedAt;
  }

  set title(title: string) {
    this.props.title = title;
    this.props.slug = Slug.createFromText(title);
    this.touch();
  }

  set content(content: string) {
    this.props.content = content;
    this.touch();
  }

  set attachments(attachments: QuestionAttachmentList) {
    this.props.attachments = attachments;
    this.touch();
  }

  set slug(slug: Slug) {
    this.props.slug = slug;
    this.touch();
  }

  set bestAnswerId(bestAnswerId: UniqueEntityId | undefined) {
    if (bestAnswerId === undefined) {
      return;
    }
    if (
      (this.props.bestAnswerId !== undefined &&
        !this.props.bestAnswerId?.equals(bestAnswerId)) ||
      this.props.bestAnswerId === undefined
    ) {
      this.addDomainEvent(
        new QuestionBestQuestionChosenEvent(this, bestAnswerId),
      );
    }

    this.props.bestAnswerId = bestAnswerId;
    this.touch();
  }

  private touch() {
    this.props.updatedAt = new Date();
  }
}
