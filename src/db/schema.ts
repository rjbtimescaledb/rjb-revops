import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  timestamp,
  decimal,
  boolean,
  integer,
  date,
  jsonb,
  index,
  uniqueIndex,
  smallint,
  bigint
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ============================================================================
// ENUMS
// ============================================================================

export const accountTypeEnum = pgEnum("account_type", [
  "strategic",
  "enterprise",
  "digital_native",
  "velocity",
  "customer",
  "partner",
]);

export const strategicTierEnum = pgEnum("strategic_tier", [
  "tier_1",
  "tier_2",
  "tier_3",
]);

export const accountStatusEnum = pgEnum("account_status", [
  "target",
  "engaged",
  "active_opportunity",
  "customer",
  "dormant",
  "disqualified",
]);

export const riskLevelEnum = pgEnum("risk_level", [
  "low",
  "medium",
  "high",
  "critical",
]);

export const hypothesisTypeEnum = pgEnum("hypothesis_type", [
  "business_unit_entry",
  "workload",
  "migration",
  "expansion",
  "competitive_displacement",
  "executive_alignment",
  "partner_route",
]);

export const hypothesisStatusEnum = pgEnum("hypothesis_status", [
  "draft",
  "active",
  "validated",
  "weakened",
  "rejected",
  "retired",
]);

export const workloadStatusEnum = pgEnum("workload_status", [
  "discovered",
  "hypothesized",
  "validated",
  "opportunity",
  "won",
  "lost",
  "retired",
]);

export const contactPersonaEnum = pgEnum("contact_persona", [
  "c_suite",
  "director",
  "manager",
  "engineer",
  "architect",
  "analyst",
  "other",
]);

export const contactSeniorityEnum = pgEnum("contact_seniority", [
  "executive",
  "senior",
  "mid",
  "junior",
  "other",
]);

export const decisionRoleEnum = pgEnum("decision_role", [
  "economic_buyer",
  "technical_buyer",
  "champion",
  "influencer",
  "user",
  "blocker",
  "unknown",
]);

export const relationshipStatusEnum = pgEnum("relationship_status", [
  "unknown",
  "identified",
  "contacted",
  "replied",
  "meeting_booked",
  "engaged",
  "champion",
  "dormant",
]);

export const dealStageEnum = pgEnum("deal_stage", [
  "discovery",
  "tfw",
  "commercials",
  "poc_kickoff",
  "poc_checkin",
  "migration_kickoff",
  "migration_execution",
  "pre_onboarding",
  "closed_won",
  "closed_lost",
]);

export const forecastCategoryEnum = pgEnum("forecast_category", [
  "commit",
  "most_likely",
  "upside",
  "pipeline",
  "omitted",
  "closed_won",
  "closed_lost",
]);

export const dealStatusEnum = pgEnum("deal_status", [
  "active",
  "paused",
  "closed_won",
  "closed_lost",
]);

export const activityTypeEnum = pgEnum("activity_type", [
  "notion_update",
  "meeting",
  "note",
  "call",
  "email",
  "outreach",
  "file_upload",
  "ai_change",
  "manual_change",
  "forecast_change",
]);

export const documentTypeEnum = pgEnum("document_type", [
  "company_research",
  "account_plan",
  "meeting_transcript",
  "technical_architecture",
  "call_notes",
  "contact_export",
  "opportunity_notes",
  "compensation_plan",
  "other",
]);

export const processingStatusEnum = pgEnum("processing_status", [
  "pending",
  "processing",
  "completed",
  "failed",
]);

export const evidenceTypeEnum = pgEnum("evidence_type", [
  "supports",
  "contradicts",
]);

export const riskTypeEnum = pgEnum("risk_type", [
  "no_champion",
  "no_economic_buyer",
  "unclear_decision_process",
  "missing_business_case",
  "technical_risk",
  "competition",
  "procurement",
  "security",
  "legal",
  "timing",
  "budget",
  "stale_next_step",
  "single_threaded",
  "unverified_assumption",
  "other",
]);

// ============================================================================
// CORE TABLES
// ============================================================================

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  displayName: varchar("display_name", { length: 255 }),
  timezone: varchar("timezone", { length: 50 }).default("Europe/Madrid"),
  currency: varchar("currency", { length: 3 }).default("EUR"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const accounts = pgTable(
  "accounts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    domain: varchar("domain", { length: 255 }),
    headquarters: varchar("headquarters", { length: 255 }),
    regions: text("regions").array(),
    employeeRange: varchar("employee_range", { length: 50 }),
    industry: varchar("industry", { length: 255 }),
    accountType: accountTypeEnum("account_type"),
    strategicTier: strategicTierEnum("strategic_tier"),
    status: accountStatusEnum("status").default("target"),
    ownerUserId: uuid("owner_user_id").references(() => users.id),
    estimatedTotalPotential: decimal("estimated_total_potential", {
      precision: 15,
      scale: 2,
    }),
    currentPipeline: decimal("current_pipeline", { precision: 15, scale: 2 }),
    accountScore: decimal("account_score", { precision: 5, scale: 2 }),
    engagementScore: decimal("engagement_score", { precision: 5, scale: 2 }),
    relationshipScore: decimal("relationship_score", { precision: 5, scale: 2 }),
    hypothesisScore: decimal("hypothesis_score", { precision: 5, scale: 2 }),
    dataFreshnessScore: decimal("data_freshness_score", { precision: 5, scale: 2 }),
    riskLevel: riskLevelEnum("risk_level"),
    lastMeaningfulActivityAt: timestamp("last_meaningful_activity_at", {
      withTimezone: true,
    }),
    nextAction: text("next_action"),
    nextActionDueAt: timestamp("next_action_due_at", { withTimezone: true }),
    summary: text("summary"),
    laymanSummary: text("layman_summary"),
    notionPageId: varchar("notion_page_id", { length: 255 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_accounts_user_id").on(table.userId),
    statusIdx: index("idx_accounts_status").on(table.status),
    tierIdx: index("idx_accounts_strategic_tier").on(table.strategicTier),
  })
);

export const businessUnits = pgTable(
  "business_units",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    name: varchar("name", { length: 255 }).notNull(),
    parentBusinessUnitId: uuid("parent_business_unit_id").references(
      () => businessUnits.id
    ),
    description: text("description"),
    strategicRelevance: varchar("strategic_relevance", { length: 255 }),
    estimatedPotential: decimal("estimated_potential", { precision: 15, scale: 2 }),
    status: varchar("status", { length: 50 }),
    sourceConfidence: decimal("source_confidence", { precision: 5, scale: 2 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_business_units_account_id").on(table.accountId),
    parentIdIdx: index("idx_business_units_parent_id").on(
      table.parentBusinessUnitId
    ),
  })
);

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    businessUnitId: uuid("business_unit_id").references(() => businessUnits.id),
    name: varchar("name", { length: 255 }).notNull(),
    productType: varchar("product_type", { length: 255 }),
    description: text("description"),
    customerFacing: boolean("customer_facing"),
    digitalPlatform: varchar("digital_platform", { length: 255 }),
    estimatedScale: varchar("estimated_scale", { length: 255 }),
    knownTechStack: text("known_tech_stack"),
    sourceConfidence: decimal("source_confidence", { precision: 5, scale: 2 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_products_account_id").on(table.accountId),
    businessUnitIdIdx: index("idx_products_business_unit_id").on(
      table.businessUnitId
    ),
  })
);

export const workloads = pgTable(
  "workloads",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    businessUnitId: uuid("business_unit_id").references(() => businessUnits.id),
    productId: uuid("product_id").references(() => products.id),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    useCase: text("use_case"),
    workloadStatus: workloadStatusEnum("workload_status").default("discovered"),
    timeSeriesIntensity: varchar("time_series_intensity", { length: 50 }),
    oltpRequirement: boolean("oltp_requirement"),
    olapRequirement: boolean("olap_requirement"),
    hybridFitScore: decimal("hybrid_fit_score", { precision: 5, scale: 2 }),
    estimatedIngestScale: varchar("estimated_ingest_scale", { length: 255 }),
    estimatedDataVolume: varchar("estimated_data_volume", { length: 255 }),
    estimatedQueryComplexity: varchar("estimated_query_complexity", { length: 255 }),
    estimatedCommercialValue: decimal("estimated_commercial_value", {
      precision: 15,
      scale: 2,
    }),
    currentDatabase: varchar("current_database", { length: 255 }),
    knownArchitecture: text("known_architecture"),
    painPoints: text("pain_points"),
    whyTimescaledb: text("why_timescaledb"),
    confidence: decimal("confidence", { precision: 5, scale: 2 }),
    lastValidatedAt: timestamp("last_validated_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_workloads_account_id").on(table.accountId),
    statusIdx: index("idx_workloads_status").on(table.workloadStatus),
  })
);

export const accountHypotheses = pgTable(
  "account_hypotheses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    title: varchar("title", { length: 255 }).notNull(),
    hypothesisType: hypothesisTypeEnum("hypothesis_type"),
    statement: text("statement"),
    rationale: text("rationale"),
    status: hypothesisStatusEnum("status").default("draft"),
    priority: integer("priority").default(0),
    confidence: decimal("confidence", { precision: 5, scale: 2 }),
    commercialPotential: decimal("commercial_potential", { precision: 15, scale: 2 }),
    technicalFit: decimal("technical_fit", { precision: 5, scale: 2 }),
    relationshipAccess: varchar("relationship_access", { length: 255 }),
    supportingEvidenceCount: integer("supporting_evidence_count").default(0),
    contradictingEvidenceCount: integer("contradicting_evidence_count").default(0),
    ownerUserId: uuid("owner_user_id").references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
    lastReviewedAt: timestamp("last_reviewed_at", { withTimezone: true }),
  },
  (table) => ({
    accountIdIdx: index("idx_hypotheses_account_id").on(table.accountId),
    statusIdx: index("idx_hypotheses_status").on(table.status),
  })
);

export const contacts = pgTable(
  "contacts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    businessUnitId: uuid("business_unit_id").references(() => businessUnits.id),
    firstName: varchar("first_name", { length: 255 }),
    lastName: varchar("last_name", { length: 255 }),
    fullName: varchar("full_name", { length: 255 }),
    jobTitle: varchar("job_title", { length: 255 }),
    seniority: contactSeniorityEnum("seniority"),
    persona: contactPersonaEnum("persona"),
    email: varchar("email", { length: 255 }),
    linkedinUrl: varchar("linkedin_url", { length: 255 }),
    location: varchar("location", { length: 255 }),
    profileSummary: text("profile_summary"),
    businessUnitInference: varchar("business_unit_inference", { length: 255 }),
    teamInference: varchar("team_inference", { length: 255 }),
    productInference: varchar("product_inference", { length: 255 }),
    techStackMentions: text("tech_stack_mentions"),
    workloadRelevance: text("workload_relevance"),
    decisionRole: decisionRoleEnum("decision_role").default("unknown"),
    relationshipStatus: relationshipStatusEnum("relationship_status").default("unknown"),
    outreachPriority: integer("outreach_priority").default(0),
    priorityReason: text("priority_reason"),
    recommendedMessageAngle: text("recommended_message_angle"),
    confidence: decimal("confidence", { precision: 5, scale: 2 }),
    sourceFileId: uuid("source_file_id"),
    externalId: varchar("external_id", { length: 255 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_contacts_account_id").on(table.accountId),
    emailIdx: index("idx_contacts_email").on(table.email),
    linkedinIdx: index("idx_contacts_linkedin_url").on(table.linkedinUrl),
    decisionRoleIdx: index("idx_contacts_decision_role").on(table.decisionRole),
  })
);

export const deals = pgTable(
  "deals",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    name: varchar("name", { length: 255 }).notNull(),
    crmExternalId: varchar("crm_external_id", { length: 255 }),
    stage: dealStageEnum("stage"),
    forecastCategory: forecastCategoryEnum("forecast_category"),
    status: dealStatusEnum("status").default("active"),
    amount: decimal("amount", { precision: 15, scale: 2 }),
    currency: varchar("currency", { length: 3 }).default("EUR"),
    newLogo: boolean("new_logo"),
    sourceType: varchar("source_type", { length: 50 }),
    outbound: boolean("outbound"),
    workloadId: uuid("workload_id").references(() => workloads.id),
    useCase: text("use_case"),
    technicalEnvironment: text("technical_environment"),
    currentDatabase: varchar("current_database", { length: 255 }),
    competition: text("competition"),
    championContactId: uuid("champion_contact_id").references(() => contacts.id),
    economicBuyerContactId: uuid("economic_buyer_contact_id").references(
      () => contacts.id
    ),
    decisionProcess: text("decision_process"),
    decisionCriteria: text("decision_criteria"),
    businessPain: text("business_pain"),
    businessImpact: text("business_impact"),
    technicalPain: text("technical_pain"),
    technicalFit: text("technical_fit"),
    closeDate: date("close_date"),
    probability: decimal("probability", { precision: 5, scale: 2 }),
    nextStep: text("next_step"),
    nextStepDueAt: timestamp("next_step_due_at", { withTimezone: true }),
    lastActivityAt: timestamp("last_activity_at", { withTimezone: true }),
    riskScore: decimal("risk_score", { precision: 5, scale: 2 }),
    riskSummary: text("risk_summary"),
    stale: boolean("stale").default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_deals_account_id").on(table.accountId),
    stageIdx: index("idx_deals_stage").on(table.stage),
    forecastIdx: index("idx_deals_forecast_category").on(table.forecastCategory),
    statusIdx: index("idx_deals_status").on(table.status),
  })
);

export const dealRisks = pgTable(
  "deal_risks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    dealId: uuid("deal_id")
      .notNull()
      .references(() => deals.id),
    riskType: riskTypeEnum("risk_type").notNull(),
    description: text("description"),
    severity: riskLevelEnum("severity"),
    status: varchar("status", { length: 50 }),
    mitigation: text("mitigation"),
    owner: varchar("owner", { length: 255 }),
    dueAt: timestamp("due_at", { withTimezone: true }),
    sourceId: uuid("source_id"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    dealIdIdx: index("idx_deal_risks_deal_id").on(table.dealId),
    riskTypeIdx: index("idx_deal_risks_risk_type").on(table.riskType),
  })
);

// Prospecting spokes, activities, source documents, evidence, and other tables continue in next file...
export const prospectingSpokes = pgTable(
  "prospecting_spokes",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    businessUnitId: uuid("business_unit_id").references(() => businessUnits.id),
    productId: uuid("product_id").references(() => products.id),
    workloadId: uuid("workload_id").references(() => workloads.id),
    hypothesisId: uuid("hypothesis_id").references(() => accountHypotheses.id),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    targetPersonas: text("target_personas"),
    targetContactCount: integer("target_contact_count"),
    contactsIdentified: integer("contacts_identified").default(0),
    contactsContacted: integer("contacts_contacted").default(0),
    responses: integer("responses").default(0),
    meetings: integer("meetings").default(0),
    qualifiedOpportunities: integer("qualified_opportunities").default(0),
    pipelineCreated: decimal("pipeline_created", { precision: 15, scale: 2 }),
    status: varchar("status", { length: 50 }),
    priority: integer("priority").default(0),
    nextAction: text("next_action"),
    nextActionDueAt: timestamp("next_action_due_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_spokes_account_id").on(table.accountId),
    hypothesisIdIdx: index("idx_spokes_hypothesis_id").on(table.hypothesisId),
  })
);

export const activities = pgTable(
  "activities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    dealId: uuid("deal_id").references(() => deals.id),
    contactId: uuid("contact_id").references(() => contacts.id),
    activityType: activityTypeEnum("activity_type").notNull(),
    title: varchar("title", { length: 255 }),
    body: text("body"),
    occurredAt: timestamp("occurred_at", { withTimezone: true }).notNull(),
    sourceType: varchar("source_type", { length: 50 }),
    sourceId: varchar("source_id", { length: 255 }),
    createdBy: varchar("created_by", { length: 255 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_activities_account_id").on(table.accountId),
    occurredAtIdx: index("idx_activities_occurred_at").on(table.occurredAt),
    activityTypeIdx: index("idx_activities_activity_type").on(table.activityType),
  })
);

export const sourceDocuments = pgTable(
  "source_documents",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    accountId: uuid("account_id")
      .notNull()
      .references(() => accounts.id),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    mimeType: varchar("mime_type", { length: 100 }),
    storagePath: varchar("storage_path", { length: 512 }),
    fileSize: bigint("file_size"),
    documentType: documentTypeEnum("document_type"),
    sourceType: varchar("source_type", { length: 50 }),
    notionPageId: varchar("notion_page_id", { length: 255 }),
    checksum: varchar("checksum", { length: 255 }),
    processingStatus: processingStatusEnum("processing_status").default("pending"),
    uploadedAt: timestamp("uploaded_at", { withTimezone: true }).defaultNow(),
    processedAt: timestamp("processed_at", { withTimezone: true }),
    processingError: text("processing_error"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    accountIdIdx: index("idx_source_documents_account_id").on(table.accountId),
    statusIdx: index("idx_source_documents_processing_status").on(
      table.processingStatus
    ),
  })
);

export const sourceFragments = pgTable(
  "source_fragments",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    sourceDocumentId: uuid("source_document_id")
      .notNull()
      .references(() => sourceDocuments.id),
    fragmentIndex: integer("fragment_index"),
    pageNumber: integer("page_number"),
    sectionTitle: varchar("section_title", { length: 255 }),
    content: text("content"),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    documentIdIdx: index("idx_source_fragments_document_id").on(
      table.sourceDocumentId
    ),
  })
);

export const evidenceLinks = pgTable(
  "evidence_links",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    entityType: varchar("entity_type", { length: 50 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    fieldName: varchar("field_name", { length: 255 }),
    sourceFragmentId: uuid("source_fragment_id").references(
      () => sourceFragments.id
    ),
    evidenceType: evidenceTypeEnum("evidence_type").notNull(),
    supportsOrContradicts: boolean("supports_or_contradicts"),
    confidence: decimal("confidence", { precision: 5, scale: 2 }),
    quotedExcerpt: text("quoted_excerpt"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    entityIdx: index("idx_evidence_links_entity").on(table.entityType, table.entityId),
    sourceIdx: index("idx_evidence_links_source").on(table.sourceFragmentId),
  })
);

export const changeLog = pgTable(
  "change_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    entityType: varchar("entity_type", { length: 50 }).notNull(),
    entityId: uuid("entity_id").notNull(),
    changeType: varchar("change_type", { length: 50 }),
    fieldName: varchar("field_name", { length: 255 }),
    oldValue: text("old_value"),
    newValue: text("new_value"),
    changeSource: varchar("change_source", { length: 50 }),
    sourceId: varchar("source_id", { length: 255 }),
    requiresReview: boolean("requires_review").default(false),
    reviewStatus: varchar("review_status", { length: 50 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    entityIdx: index("idx_change_log_entity").on(table.entityType, table.entityId),
    createdAtIdx: index("idx_change_log_created_at").on(table.createdAt),
  })
);

export const notionSyncConfiguration = pgTable(
  "notion_sync_configuration",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    notionObjectType: varchar("notion_object_type", { length: 100 }),
    notionSourceId: varchar("notion_source_id", { length: 255 }),
    syncTarget: varchar("sync_target", { length: 100 }),
    propertyMapping: jsonb("property_mapping"),
    lastSyncedAt: timestamp("last_synced_at", { withTimezone: true }),
    lastCursor: varchar("last_cursor", { length: 255 }),
    syncEnabled: boolean("sync_enabled").default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_notion_sync_user_id").on(table.userId),
  })
);

export const forecastScenarios = pgTable(
  "forecast_scenarios",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    quarter: varchar("quarter", { length: 2 }),
    year: smallint("year"),
    description: text("description"),
    isDefault: boolean("is_default").default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_forecast_scenarios_user_id").on(table.userId),
    defaultIdx: index("idx_forecast_scenarios_default").on(table.isDefault),
  })
);

export const forecastScenarioLineItems = pgTable(
  "forecast_scenario_line_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    scenarioId: uuid("scenario_id")
      .notNull()
      .references(() => forecastScenarios.id),
    dealId: uuid("deal_id")
      .notNull()
      .references(() => deals.id),
    included: boolean("included").default(true),
    overrideAmount: decimal("override_amount", { precision: 15, scale: 2 }),
    overrideProbability: decimal("override_probability", { precision: 5, scale: 2 }),
    overrideForecastCategory: forecastCategoryEnum("override_forecast_category"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    scenarioIdIdx: index("idx_scenario_line_items_scenario_id").on(table.scenarioId),
  })
);

export const compensationPlans = pgTable(
  "compensation_plans",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    effectiveFrom: date("effective_from").notNull(),
    effectiveTo: date("effective_to"),
    currency: varchar("currency", { length: 3 }).default("EUR"),
    quota: decimal("quota", { precision: 15, scale: 2 }),
    newLogoQuota: decimal("new_logo_quota", { precision: 15, scale: 2 }),
    baseRate: decimal("base_rate", { precision: 10, scale: 4 }),
    taxRate: decimal("tax_rate", { precision: 5, scale: 2 }),
    rulesJson: jsonb("rules_json"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_compensation_plans_user_id").on(table.userId),
    effectiveFromIdx: index("idx_compensation_plans_effective_from").on(
      table.effectiveFrom
    ),
  })
);

export const developmentGoals = pgTable(
  "development_goals",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    category: varchar("category", { length: 100 }),
    title: varchar("title", { length: 255 }).notNull(),
    description: text("description"),
    status: varchar("status", { length: 50 }),
    priority: integer("priority").default(0),
    targetDate: date("target_date"),
    progressPercent: integer("progress_percent").default(0),
    successMeasure: text("success_measure"),
    nextAction: text("next_action"),
    notionPageId: varchar("notion_page_id", { length: 255 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_development_goals_user_id").on(table.userId),
    categoryIdx: index("idx_development_goals_category").on(table.category),
    statusIdx: index("idx_development_goals_status").on(table.status),
  })
);

export const syncRunRecords = pgTable(
  "sync_run_records",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id),
    source: varchar("source", { length: 50 }),
    startTime: timestamp("start_time", { withTimezone: true }).notNull(),
    endTime: timestamp("end_time", { withTimezone: true }),
    recordsScanned: integer("records_scanned").default(0),
    recordsCreated: integer("records_created").default(0),
    recordsUpdated: integer("records_updated").default(0),
    recordsSkipped: integer("records_skipped").default(0),
    conflicts: integer("conflicts").default(0),
    errors: integer("errors").default(0),
    status: varchar("status", { length: 50 }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    userIdIdx: index("idx_sync_run_records_user_id").on(table.userId),
    startTimeIdx: index("idx_sync_run_records_start_time").on(table.startTime),
  })
);

// ============================================================================
// RELATIONS
// ============================================================================

export const accountsRelations = relations(accounts, ({ one, many }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
  owner: one(users, {
    fields: [accounts.ownerUserId],
    references: [users.id],
  }),
  businessUnits: many(businessUnits),
  products: many(products),
  workloads: many(workloads),
  hypotheses: many(accountHypotheses),
  contacts: many(contacts),
  deals: many(deals),
  activities: many(activities),
}));

export const dealsRelations = relations(deals, ({ one, many }) => ({
  account: one(accounts, {
    fields: [deals.accountId],
    references: [accounts.id],
  }),
  champion: one(contacts, {
    fields: [deals.championContactId],
    references: [contacts.id],
  }),
  economicBuyer: one(contacts, {
    fields: [deals.economicBuyerContactId],
    references: [contacts.id],
  }),
  risks: many(dealRisks),
}));

export const contactsRelations = relations(contacts, ({ one }) => ({
  account: one(accounts, {
    fields: [contacts.accountId],
    references: [accounts.id],
  }),
  businessUnit: one(businessUnits, {
    fields: [contacts.businessUnitId],
    references: [businessUnits.id],
  }),
}));
