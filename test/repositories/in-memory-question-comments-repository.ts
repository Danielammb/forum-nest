import type { PaginationParams } from "@/core/repositories/pagination-params.js";
import type { QuestionCommentsRepository } from "@/domain/forum/application/repositories/question-comments-repository.js";
import type { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment.js";
import { InMemoryStudentsRepository } from "./in-memory-students-repository";
import { CommentWithAuthor } from "@/domain/forum/enterprise/entities/value-objects/comment-with-author";

export class InMemoryQuestionCommentsRepository implements QuestionCommentsRepository {
  public items: QuestionComment[] = [];

  constructor(private studentsRepository: InMemoryStudentsRepository) {}

  async create(questionComment: QuestionComment) {
    this.items.push(questionComment);
  }

  async findById(id: string): Promise<QuestionComment | null> {
    return this.items.find((item) => item.id.toString() === id) ?? null;
  }

  async delete(questionComment: QuestionComment) {
    const itemIndex = this.items.findIndex(
      (item) => item.id === questionComment.id,
    );
    this.items.splice(itemIndex, 1);
  }

  async findManybyQuestionId(
    questionId: string,
    params: PaginationParams,
  ): Promise<QuestionComment[]> {
    return this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((params.page - 1) * 20, params.page * 20);
  }

  async findManybyQuestionIdWithAuthor(
    questionId: string,
    params: PaginationParams,
  ): Promise<CommentWithAuthor[]> {
    return this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((params.page - 1) * 20, params.page * 20)
      .map((_item) => {
        return CommentWithAuthor.create({
          commentId: _item.id,
          content: _item.content,
          createdAt: _item.createdAt,
          updatedAt: _item.updatedAt || undefined,
          authorId: _item.authorId,
          authorName:
            this.studentsRepository.items.find((student) =>
              student.id.equals(_item.authorId),
            )?.name ?? "Unknown User",
        });
      });
  }
}
