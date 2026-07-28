import { beforeEach, describe, expect, it } from "vitest";
import { RegisterStudentUseCase } from "./register-student";
import { StudentsRepository } from "../repositories/students-repository";
import { HashGenerator } from "../cryptography/hash-generator";
import { InMemoryStudentsRepository } from "test/repositories/in-memory-students-repository";
import { FakeHasher } from "test/cryptography/fake-hasher";

let studentsRepository: StudentsRepository;
let hashGenerator: HashGenerator;

let registerStudent: RegisterStudentUseCase;

describe("Register Student", () => {
  beforeEach(() => {
    studentsRepository = new InMemoryStudentsRepository();
    hashGenerator = new FakeHasher();
    registerStudent = new RegisterStudentUseCase(
      studentsRepository,
      hashGenerator,
    );
  });

  it("should be able to register a student", async () => {
    const result = await registerStudent.execute({
      name: "John",
      email: "john@email.com",
      password: "123456",
    });
    expect(result.isRight()).toBe(true);
    expect(result.value.student.id).toBeTruthy();
    const hashedPassword = await hashGenerator.hash("123456");
    expect(studentsRepository.items[0].password).toEqual(hashedPassword);
  });
});
