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
import { CommentOnAnswerUseCase } from "@/domain/forum/application/use-cases/comment-on-answer";

const commentAnswerBodySchema = z.object({
  content: z.string(),
});

type CommentAnswerBodySchema = z.infer<typeof commentAnswerBodySchema>;

@Controller("/answer/:answerId/comments")
export class CommentAnswerController {
  constructor(private commentAnswer: CommentOnAnswerUseCase) {}

  @Post()
  @HttpCode(201)
  async handle(
    @CurrentUser() user: TokenPayload,
    @Body(new ZodValidationPipe(commentAnswerBodySchema))
    body: CommentAnswerBodySchema,
    @Param("answerId") answerId: string,
  ) {
    const { content } = body;
    const userId = user.sub;

    const result = await this.commentAnswer.execute({
      authorId: userId,
      answerId,
      content,
    });

    if (result.isLeft()) {
      throw new BadRequestException();
    }
  }
}
