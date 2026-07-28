import { beforeEach, describe, expect, it } from "vitest";
import { StudentsRepository } from "../repositories/students-repository";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository";
import { FakeHasher } from "test/cryptography/fake-hasher";
import { AuthenticateStudentUseCase } from "./authenticate-student";
import { Encrypter } from "../cryptography/encrypter";
import { HashComparer } from "../cryptography/hash-comparer";
import { FakeEncrypter } from "test/cryptography/fake-encrypter";
import { makeStudent } from "test/factories/make-student";

let studentsRepository: StudentsRepository;
let hashComparer: HashComparer;
let encrypter: Encrypter;
let authenticateStudent: AuthenticateStudentUseCase;

describe("Authenticate Student", () => {
  beforeEach(() => {
    studentsRepository = new InMemoryStudentsRepository();
    hashComparer = new FakeHasher();
    encrypter = new FakeEncrypter();
    authenticateStudent = new AuthenticateStudentUseCase(
      studentsRepository,
      hashComparer,
      encrypter,
    );
  });

  it("should be able to authenticate a student", async () => {
    const student = makeStudent({
      email: "john@email.com",
      password: await hashComparer.hash("123456"),
    });
    studentsRepository.create(student);
    const result = await authenticateStudent.execute({
      email: "john@email.com",
      password: "123456",
    });
    expect(result.isRight()).toBe(true);
    expect(result.value.accessToken).toBeTruthy();
  });

  it("should not be able to authenticate a student", async () => {
    const student = makeStudent({
      email: "john@email.com",
      password: await hashComparer.hash("123456"),
    });
    studentsRepository.create(student);
    const result1 = await authenticateStudent.execute({
      email: "john@email.com",
      password: "123",
    });
    expect(result1.isLeft()).toBe(true);
    const result2 = await authenticateStudent.execute({
      email: "john1@email.com",
      password: "123456",
    });
    expect(result2.isLeft()).toBe(true);
  });
});
