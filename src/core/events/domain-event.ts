import type { UniqueEntityId } from "../entities/unique-entity-ids.js";

export interface DomainEvent {
  ocurredAt: Date;
  getAggregateId(): UniqueEntityId;
}
