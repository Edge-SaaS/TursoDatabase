import { db } from './db';
import { users } from './db/schema';

async function main() {
  // Insérer un utilisateur
  const newUser = await db.insert(users).values({
    name: 'John Doe',
    email: 'john@example.com',
  }).returning();

  console.log('Nouvel utilisateur créé:', newUser);

  // Récupérer tous les utilisateurs
  const allUsers = await db.select().from(users);
  console.log('Tous les utilisateurs:', allUsers);
}

main();
