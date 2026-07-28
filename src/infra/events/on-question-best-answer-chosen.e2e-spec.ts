import { DomainEvents } from "@/core/events/domain-events";
import { Slug } from "@/domain/forum/enterprise/entities/value-objects/slug";
import { AppModule } from "@/infra/app.module";
import { DatabaseModule } from "@/infra/database/database.module";
import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { INestApplication } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import request from "supertest";
import { AnswerFactory } from "test/factories/make-answer";
import { QuestionFactory } from "test/factories/make-question";
import { StudentFactory } from "test/factories/make-student";
import { waitFor } from "test/utils/wait-for";

describe("On choose question best answer [e2e]", () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let studentFactory: StudentFactory;
  let questionFactory: QuestionFactory;
  let answerFactory: AnswerFactory;
  let jwt: JwtService;

  beforeAll(async () => {
    DomainEvents.shouldRun = true;
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule, DatabaseModule],
      providers: [StudentFactory, QuestionFactory, AnswerFactory],
    }).compile();

    app = moduleRef.createNestApplication();
    prisma = moduleRef.get(PrismaService);
    studentFactory = moduleRef.get(StudentFactory);
    questionFactory = moduleRef.get(QuestionFactory);
    answerFactory = moduleRef.get(AnswerFactory);
    jwt = moduleRef.get(JwtService);
    await app.init();
  });

  test("should dispatch an event when an best answer is chosen", async () => {
    const questionAuthor = await studentFactory.makePrismaStudent();
    const answerAuthor = await studentFactory.makePrismaStudent();

    const accessToken = jwt.sign({ sub: questionAuthor.id.toString() });

    const question = await questionFactory.makePrismaQuestion({
      title: "choose-best-answer-question",
      slug: Slug.create("choose-best-answer-question"),
      content: "question-content",
      authorId: questionAuthor.id,
    });

    const answer = await answerFactory.makePrismaAnswer({
      content: "answer-content",
      authorId: answerAuthor.id,
      questionId: question.id,
    });

    const response = await request(app.getHttpServer())
      .patch(`/answer/${answer.id.toString()}/choose-as-best`)
      .set("Authorization", `Bearer ${accessToken}`)
      .send();

    await waitFor(async () => {
      const notificationOnDatabase = await prisma.notification.findMany({
        where: {
          recipientId: answerAuthor.id.toString(),
        },
      });
      expect(notificationOnDatabase).toHaveLength(1);
    });
  });
});
