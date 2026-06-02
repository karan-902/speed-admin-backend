import "dotenv/config";
import { Role } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt";
import { admin } from "../src/config/env.configuration";
const now = BigInt(Date.now());
export async function main() {
  try {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    await prisma.user.upsert({
      where: { email: admin.email },
      update: {},
      create: {
        email: admin.email,
        first_name: admin.first_name,
        last_name: admin.last_name,
        password: hashedPassword,
        created_at: now,
        updated_at: now,
        role: Role.ADMIN,
      },
    });
    console.log("Admin Created Successfully");
  } catch (error) {
    console.error(error);
  }
}
main();
