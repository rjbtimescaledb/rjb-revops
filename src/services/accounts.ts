import { db } from "@/db";
import { accounts, contacts, deals, accountHypotheses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { count } from "drizzle-orm";

export async function getAccounts(userId: string) {
  return await db.query.accounts.findMany({
    where: eq(accounts.userId, userId),
    orderBy: (accounts, { desc }) => [desc(accounts.accountScore)],
  });
}

export async function getAccount(userId: string, accountId: string) {
  return await db.query.accounts.findFirst({
    where: and(eq(accounts.userId, userId), eq(accounts.id, accountId)),
    with: {
      businessUnits: true,
      products: true,
      workloads: true,
      hypotheses: true,
      contacts: true,
      deals: true,
    },
  });
}

export async function createAccount(
  userId: string,
  data: {
    name: string;
    domain?: string;
    industry?: string;
    headquarters?: string;
  }
) {
  const [account] = await db
    .insert(accounts)
    .values({
      userId,
      ...data,
      status: "target",
    })
    .returning();

  return account;
}

export async function updateAccount(
  userId: string,
  accountId: string,
  data: Partial<typeof accounts.$inferInsert>
) {
  const [account] = await db
    .update(accounts)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(accounts.userId, userId), eq(accounts.id, accountId)))
    .returning();

  return account;
}

export async function getAccountSummary(userId: string, accountId: string) {
  const account = await getAccount(userId, accountId);
  if (!account) return null;

  const contactCount = await db
    .select({ count: count() })
    .from(contacts)
    .where(eq(contacts.accountId, accountId));

  const dealCount = await db
    .select({ count: count() })
    .from(deals)
    .where(eq(deals.accountId, accountId));

  const hypothesisCount = await db
    .select({ count: count() })
    .from(accountHypotheses)
    .where(eq(accountHypotheses.accountId, accountId));

  return {
    account,
    contactCount: contactCount[0]?.count || 0,
    dealCount: dealCount[0]?.count || 0,
    hypothesisCount: hypothesisCount[0]?.count || 0,
  };
}

export async function getStrategicAccounts(userId: string) {
  return await db.query.accounts.findMany({
    where: and(
      eq(accounts.userId, userId),
      eq(accounts.accountType, "strategic")
    ),
    orderBy: (accounts, { desc }) => [desc(accounts.accountScore)],
    limit: 10,
  });
}
