import { AnswerWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/answer-with-author";

export class AnswerWithAuthorPresenter {
  static toHTTP(answer: AnswerWithAuthor) {
    return {
      answerId: answer.answerId.toString(),
      authorId: answer.authorId.toString(),
      questionId: answer.questionId.toString(),
      authorName: answer.authorName,
      content: answer.content,
      createdAt: answer.createdAt,
      updatedAt: answer.updatedAt,
    };
  }
}
