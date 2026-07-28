import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  Param,
  Post,
} from "@nestjs/common";
import { z } from "zod";
import { ZodValidationPipe } from "@/infra/http/pipes/zod-validation-pipe";
import { CurrentUser } from "@/infra/auth/current-user-decorator";
import type { TokenPayload } from "@/infra/auth/jwt.strategy";
import { CommentOnQuestionUseCase } from "@/domain/forum/application/use-cases/comment-on-question";

const commentQuestionBodySchema = z.object({
  content: z.string(),
});

type CommentQuestionBodySchema = z.infer<typeof commentQuestionBodySchema>;

@Controller("/question/:questionId/comments")
export class CommentQuestionController {
  constructor(private commentQuestion: CommentOnQuestionUseCase) {}

  @Post()
  @HttpCode(201)
  async handle(
    @CurrentUser() user: TokenPayload,
    @Body(new ZodValidationPipe(commentQuestionBodySchema))
    body: CommentQuestionBodySchema,
    @Param("questionId") questionId: string,
  ) {
    const { content } = body;
    const userId = user.sub;
    const result = await this.commentQuestion.execute({
      authorId: userId,
      questionId,
      content,
    });

    if (result.isLeft()) {
      throw new BadRequestException();
    }
  }
}
