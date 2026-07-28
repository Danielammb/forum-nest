import { QuestionDetails } from "@/domain/forum/enterprise/entities/value-objects/question-details";

export class QuestionDetailsPresenter {
  static toHTTP(question: QuestionDetails) {
    return {
      questionId: question.questionId.toString(),
      author: question.authorName,
      authorId: question.authorId.toString(),
      title: question.title,
      content: question.content,
      slug: question.slug.value,
      bestAnswerId: question.bestAnswerId?.toString(),
      createdAt: question.createdAt,
      updatedAt: question.updatedAt,
      attachments: question.attachments.map((attachment) => ({
        attachmentId: attachment.id.toString(),
        title: attachment.title,
        url: attachment.url,
      })),
    };
  }
}
