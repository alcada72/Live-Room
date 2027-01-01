-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_usuarios" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "avatar" TEXT NOT NULL DEFAULT '/default.png',
    "notificationToken" TEXT,
    "password" TEXT NOT NULL
);
INSERT INTO "new_usuarios" ("email", "id", "name", "notificationToken", "password", "telefone") SELECT "email", "id", "name", "notificationToken", "password", "telefone" FROM "usuarios";
DROP TABLE "usuarios";
ALTER TABLE "new_usuarios" RENAME TO "usuarios";
CREATE UNIQUE INDEX "usuarios_email_key" ON "usuarios"("email");
CREATE UNIQUE INDEX "usuarios_telefone_key" ON "usuarios"("telefone");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
