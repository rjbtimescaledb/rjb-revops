import { db } from "@/db";
import { deals, dealRisks } from "@/db/schema";
import { eq, and, gte, lte } from "drizzle-orm";

export async function getDeals(userId: string, accountId?: string) {
  const query = accountId
    ? and(eq(deals.userId, userId), eq(deals.accountId, accountId))
    : eq(deals.userId, userId);

  return await db.query.deals.findMany({
    where: query,
    orderBy: (deals, { desc }) => [desc(deals.amount)],
    with: {
      risks: true,
    },
  });
}

export async function getDeal(userId: string, dealId: string) {
  return await db.query.deals.findFirst({
    where: and(eq(deals.userId, userId), eq(deals.id, dealId)),
    with: {
      risks: true,
    },
  });
}

export async function createDeal(
  userId: string,
  accountId: string,
  data: {
    name: string;
    amount?: number;
    stage?: string;
    forecastCategory?: string;
  }
) {
  const [deal] = await db
    .insert(deals)
    .values({
      userId,
      accountId,
      ...data,
      status: "active",
    })
    .returning();

  return deal;
}

export async function updateDeal(
  userId: string,
  dealId: string,
  data: Partial<typeof deals.$inferInsert>
) {
  const [deal] = await db
    .update(deals)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(deals.userId, userId), eq(deals.id, dealId)))
    .returning();

  return deal;
}

export async function getDealsByForecastCategory(
  userId: string,
  category: string
) {
  return await db.query.deals.findMany({
    where: and(
      eq(deals.userId, userId),
      eq(deals.forecastCategory, category as any)
    ),
    orderBy: (deals, { desc }) => [desc(deals.amount)],
  });
}

export async function getTotalForecast(userId: string) {
  const result = await db.query.deals.findMany({
    where: and(eq(deals.userId, userId), eq(deals.status, "active")),
  });

  const byCategory = {
    commit: 0,
    most_likely: 0,
    upside: 0,
    pipeline: 0,
  };

  result.forEach((deal) => {
    const category = deal.forecastCategory as string;
    if (category in byCategory) {
      byCategory[category as keyof typeof byCategory] +=
        Number(deal.amount) || 0;
    }
  });

  return byCategory;
}

export async function getStaleDeals(userId: string) {
  return await db.query.deals.findMany({
    where: and(eq(deals.userId, userId), eq(deals.stale, true)),
    orderBy: (deals, { desc }) => [desc(deals.lastActivityAt)],
  });
}

export async function addDealRisk(
  userId: string,
  dealId: string,
  data: {
    riskType: string;
    description?: string;
    severity?: string;
  }
) {
  const [risk] = await db
    .insert(dealRisks)
    .values({
      userId,
      dealId,
      ...data,
    })
    .returning();

  return risk;
}

export async function getDealRisks(userId: string, dealId: string) {
  return await db.query.dealRisks.findMany({
    where: and(eq(dealRisks.userId, userId), eq(dealRisks.dealId, dealId)),
  });
}
