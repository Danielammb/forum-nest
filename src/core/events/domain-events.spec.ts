import { describe, expect, it, vi } from "vitest";
import { AggregateRoot } from "../entities/aggregate-root.js";
import type { UniqueEntityId } from "../entities/unique-entity-ids.js";
import type { DomainEvent } from "./domain-event.js";
import { DomainEvents } from "./domain-events.js";

class CustomAggregateCreated implements DomainEvent {
  public ocurredAt: Date;
  private aggregate: CustomAggregate;

  constructor(aggregate: CustomAggregate) {
    this.ocurredAt = new Date();
    this.aggregate = aggregate;
  }

  public getAggregateId(): UniqueEntityId {
    return this.aggregate.id;
  }
}

class CustomAggregate extends AggregateRoot<any> {
  static create() {
    const aggregate = new CustomAggregate({});

    aggregate.addDomainEvent(new CustomAggregateCreated(aggregate));

    return aggregate;
  }
}

describe("domain events", () => {
  it("shoudl be able to dispatch and listen to events", () => {
    const callbackSpy = vi.fn();
    //subscriber cadastrado (ouvindo o evento de resposta criada)
    DomainEvents.register(callbackSpy, CustomAggregateCreated.name);
    //estou criando a resposta, mas sem salvar ainda no banco
    const aggregate = CustomAggregate.create();
    //evento foi criado
    expect(aggregate.domainEvents).toHaveLength(1);
    //estou disparando os eventos desse aggregate especifico
    DomainEvents.dispatchEventsForAggregate(aggregate.id);
    //meu callback de resposta criada foi chamado
    expect(callbackSpy).toHaveBeenCalled();
  });
});
