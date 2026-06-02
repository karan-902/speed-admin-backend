/*
  Warnings:

  - You are about to drop the column `slug` on the `categories` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `products` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `users` table. All the data in the column will be lost.
  - Made the column `paid_at` on table `orders` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `public_id` to the `product_images` table without a default value. This is not possible if the table is not empty.
  - Added the required column `first_name` to the `users` table without a default value. This is not possible if the table is not empty.
  - Added the required column `last_name` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `categories_slug_key` ON `categories`;

-- DropIndex
DROP INDEX `products_slug_key` ON `products`;

-- DropIndex
DROP INDEX `users_username_key` ON `users`;

-- AlterTable
ALTER TABLE `cart` MODIFY `created_at` BIGINT NOT NULL,
    MODIFY `updated_at` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `cart_items` MODIFY `createdAt` BIGINT NOT NULL,
    MODIFY `updatedAt` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `categories` DROP COLUMN `slug`,
    ADD COLUMN `visiblity` BOOLEAN NULL DEFAULT true,
    MODIFY `created_at` BIGINT NOT NULL,
    MODIFY `updated_at` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `order_items` MODIFY `created_at` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `orders` MODIFY `paid_at` BIGINT NOT NULL,
    MODIFY `created_at` BIGINT NOT NULL,
    MODIFY `updated_at` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `product_images` ADD COLUMN `public_id` VARCHAR(255) NOT NULL;

-- AlterTable
ALTER TABLE `products` DROP COLUMN `slug`,
    ADD COLUMN `spotlight` BOOLEAN NULL DEFAULT false,
    ADD COLUMN `thumbnail` VARCHAR(191) NULL,
    ADD COLUMN `visiblity` BOOLEAN NULL DEFAULT true,
    MODIFY `created_at` BIGINT NOT NULL,
    MODIFY `updated_at` BIGINT NOT NULL;

-- AlterTable
ALTER TABLE `users` DROP COLUMN `username`,
    ADD COLUMN `first_name` VARCHAR(255) NOT NULL,
    ADD COLUMN `last_name` VARCHAR(255) NOT NULL,
    MODIFY `created_at` BIGINT NOT NULL,
    MODIFY `updated_at` BIGINT NOT NULL;

-- CreateTable
CREATE TABLE `sessions` (
    `session_id` VARCHAR(191) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `refresh_token` TEXT NOT NULL,
    `user_agent` VARCHAR(191) NULL,
    `ip_address` VARCHAR(191) NULL,
    `device_name` VARCHAR(191) NULL,
    `is_revoked` BOOLEAN NOT NULL DEFAULT false,
    `created_at` BIGINT NOT NULL,
    `updated_at` BIGINT NOT NULL,
    `status` ENUM('active', 'inactive', 'expired') NULL DEFAULT 'active',
    `expires_at` BIGINT NOT NULL,

    INDEX `sessions_user_id_idx`(`user_id`),
    PRIMARY KEY (`session_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `thumbnail_images` (
    `id` VARCHAR(191) NOT NULL,
    `url` VARCHAR(191) NOT NULL,
    `product_id` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `thumbnail_images_product_id_key`(`product_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `sessions` ADD CONSTRAINT `sessions_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `thumbnail_images` ADD CONSTRAINT `thumbnail_images_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
