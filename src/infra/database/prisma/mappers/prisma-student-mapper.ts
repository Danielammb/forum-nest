import { UniqueEntityId } from "@/core/entities/unique-entity-ids";
import { Student } from "@/domain/forum/enterprise/entities/students";
import { User as PrismaStudent, Prisma } from "generated/prisma/client";

export class PrismaStudentMapper {
  static toDomain(student: PrismaStudent) {
    return Student.create(
      {
        email: student.email,
        password: student.password,
        name: student.name,
      },
      new UniqueEntityId(student.id),
    );
  }
  static toPrisma(student: Student): Prisma.UserUncheckedCreateInput {
    return {
      email: student.email,
      password: student.password,
      name: student.name,
      id: student.id.toString(),
    };
  }
}
