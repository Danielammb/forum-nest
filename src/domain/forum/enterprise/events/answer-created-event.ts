import type { UniqueEntityId } from "@/core/entities/unique-entity-ids.js";
import type { DomainEvent } from "@/core/events/domain-event.js";
import type { Answer } from "../entities/answer.js";

export class AnswerCreatedEvent implements DomainEvent {
  public ocurredAt: Date;
  public answer: Answer;

  constructor(answer: Answer) {
    this.ocurredAt = new Date();
    this.answer = answer;
  }

  getAggregateId(): UniqueEntityId {
    return this.answer.id;
  }
}
