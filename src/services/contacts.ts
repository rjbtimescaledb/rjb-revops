import { db } from "@/db";
import { contacts, contactToDeals } from "@/db/schema";
import { eq, and, ilike } from "drizzle-orm";

export async function getContacts(userId: string, accountId?: string) {
  const query = accountId
    ? and(eq(contacts.userId, userId), eq(contacts.accountId, accountId))
    : eq(contacts.userId, userId);

  return await db.query.contacts.findMany({
    where: query,
    orderBy: (contacts, { desc, asc }) => [
      desc(contacts.outreachPriority),
      asc(contacts.fullName),
    ],
  });
}

export async function getContact(userId: string, contactId: string) {
  return await db.query.contacts.findFirst({
    where: and(eq(contacts.userId, userId), eq(contacts.id, contactId)),
  });
}

export async function searchContacts(
  userId: string,
  query: string,
  accountId?: string
) {
  const conditions = accountId
    ? and(
        eq(contacts.userId, userId),
        eq(contacts.accountId, accountId),
        ilike(contacts.fullName, `%${query}%`)
      )
    : and(
        eq(contacts.userId, userId),
        ilike(contacts.fullName, `%${query}%`)
      );

  return await db.query.contacts.findMany({
    where: conditions,
    limit: 20,
  });
}

export async function createContact(
  userId: string,
  accountId: string,
  data: {
    fullName: string;
    email?: string;
    jobTitle?: string;
    linkedinUrl?: string;
  }
) {
  const [contact] = await db
    .insert(contacts)
    .values({
      userId,
      accountId,
      ...data,
      relationshipStatus: "unknown",
    })
    .returning();

  return contact;
}

export async function updateContact(
  userId: string,
  contactId: string,
  data: Partial<typeof contacts.$inferInsert>
) {
  const [contact] = await db
    .update(contacts)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(contacts.userId, userId), eq(contacts.id, contactId)))
    .returning();

  return contact;
}

export async function getContactsByDecisionRole(
  userId: string,
  accountId: string,
  role: string
) {
  return await db.query.contacts.findMany({
    where: and(
      eq(contacts.userId, userId),
      eq(contacts.accountId, accountId),
      eq(contacts.decisionRole, role as any)
    ),
  });
}

export async function getPriorityContacts(userId: string, accountId: string) {
  return await db.query.contacts.findMany({
    where: and(
      eq(contacts.userId, userId),
      eq(contacts.accountId, accountId)
    ),
    orderBy: (contacts, { desc }) => [desc(contacts.outreachPriority)],
    limit: 10,
  });
}
