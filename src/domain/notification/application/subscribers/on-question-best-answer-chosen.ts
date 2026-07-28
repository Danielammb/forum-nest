import { DomainEvents } from "@/core/events/domain-events.js";
import { EventHandler } from "@/core/events/event-handler.js";
import { SendNotificationUseCase } from "../use-cases/send-notification.js";
import { AnswersRepository } from "@/domain/forum/application/repositories/answers-repository.js";
import { QuestionBestQuestionChosenEvent } from "@/domain/forum/enterprise/events/question-best-answer-chosen-event.js";
import { Injectable } from "@nestjs/common";

@Injectable()
export class OnQuestionBestAnswerChosen implements EventHandler {
  constructor(
    private answersRepository: AnswersRepository,
    private sendNotification: SendNotificationUseCase,
  ) {
    this.setupSubscriptions();
  }

  setupSubscriptions(): void {
    DomainEvents.register(
      this.sendQuestionBestAnswerChosenNotification.bind(this),
      QuestionBestQuestionChosenEvent.name,
    );
  }

  private async sendQuestionBestAnswerChosenNotification(
    event: QuestionBestQuestionChosenEvent,
  ) {
    const answer = await this.answersRepository.findById(
      event.bestAnswerId.toString(),
    );

    if (answer) {
      await this.sendNotification.execute({
        recipientId: answer?.authorId.toString(),
        title: `Sua resposta foi escolhida!`,
        content: `Parabéns, a sua resposta foi escolhida pelo autor!`,
      });
    }
  }
}
