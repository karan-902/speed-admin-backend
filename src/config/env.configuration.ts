import dotenv from "dotenv";
dotenv.config({ path: [".env", ".env.development"] });
export const dbConfig = {
  host: process.env.DATABASE_HOST as string,
  user: process.env.DATABASE_USER as string,
  password: process.env.DATABASE_PASSWORD as string,
  database: process.env.DATABASE_NAME as string,
};

export const port = Number(process.env.PORT) || 6060;
export const dbUrl = process.env.DATABASE_URL as string;
export const admin = {
  email: process.env.DATABASE_ADMIN_EMAIL!,
  password: process.env.DATABASE_ADMIN_PASSWORD!,
  first_name: process.env.DATABASE_ADMIN_FIRST_NAME!,
  last_name: process.env.DATABASE_ADMIN_LAST_NAME!,
};
