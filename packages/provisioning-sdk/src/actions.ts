/**
 * Payload types for the Provisioning API's custom actions.
 *
 * Hand-written on purpose: these endpoints are not described by the public
 * resources schema, so the target config names the type and this module
 * declares it. Generated resources import from here.
 */

/** Payload for `PATCH organizations/:id/transfer_ownership`. */
export type TransferOwnershipDataType = {
  type: 'organizations'
  id: string
  new_owner_email: string
}

// Pricing (provisioning-api#599). Payloads go out as JSON:API objects: `type`,
// an optional `id` and the attributes; a resource identifier becomes a relationship.
// Answers are the `data` of the response, flattened like any resource.

/** Payload for `POST subscriptions/:id/payment_method`. */
export type SubscriptionPaymentMethodDataType = {
  type: 'subscriptions'
  id: string
  setup_intent_id: string
}

/** Payload for `POST subscriptions/:id/upgrade` and `upgrade/preview`. */
export type SubscriptionUpgradeDataType = {
  type: 'subscriptions'
  id: string
  modules: string[]
}

/** Payload for `POST organizations/:id/ask_owner`. */
export type OrganizationAskOwnerDataType = {
  type: 'organizations'
  id: string
  message: string
}

/** Payload for `POST subscription_changes/preview`, the same as the creation. */
export type SubscriptionChangePreviewDataType = {
  type: 'subscription_changes'
  kind: 'add' | 'release' | 'enable' | 'disable'
  entitlement_code: string
  quantity?: number
  organization: { type: 'organizations'; id: string | null }
}

type ActionAnswer<T extends string> = { id: string; type: T }

/** The card a subscription pays with. */
export type SubscriptionCard = { brand: string; last4: string; exp_month: number; exp_year: number }

/** Answer of `POST subscriptions/:id/setup_intent`: the browser finishes the setup with the secret. */
export type SetupIntent = ActionAnswer<'setup_intents'> & { client_secret: string; account?: string | null }

/** Answer of `POST subscriptions/:id/payment_method`. */
export type SubscriptionPaymentMethod = ActionAnswer<'subscriptions'> & {
  payment_method: SubscriptionCard | null
  status: string
}

/** Answer of `POST subscriptions/:id/pay`. */
export type SubscriptionPayment = ActionAnswer<'subscriptions'> & {
  status: string
  settled: boolean
  invoices: Array<{
    number: string
    status: string
    total_amount_cents: number
    currency_code: string
    last_payment_error?: string | null
  }>
}

/** Answer of `POST subscriptions/:id/cancel` and `resume`. */
export type SubscriptionEnding = ActionAnswer<'subscriptions'> & {
  status: string
  canceled_at: string | null
  current_period_end: string | null
}

/** Answer of `POST subscriptions/:id/upgrade`. */
export type SubscriptionUpgraded = ActionAnswer<'subscriptions'> & {
  status: string
  plan: string
  live_allowed: boolean
  current_period_start: string | null
  current_period_end: string | null
}

/** Answer of `POST subscriptions/:id/upgrade/preview`: what the upgrade would do and what stops it. */
export type SubscriptionUpgradePreview = ActionAnswer<'subscription_upgrades'> & {
  plan: string | null
  currency_code: string | null
  platform_fee_cents: number | null
  billing_cycle: string | null
  modules: string[]
  allowed: boolean
  problems: string[]
  organizations: Array<{
    id: string
    slug: string
    usage: Array<{ code: string; used: number; limit: number | null }>
    problems: string[]
  }>
}

/** A resource an organization counts against its limit. Prices only for the owners. */
export type UsageResource = {
  code: string
  used: number | null
  included: number | null
  added: number | null
  limit: number | null
  max: number | null
  addable: number | null
  block_size: number | null
  requires_module: string | null
  block_cents?: number | null
}

export type UsageModule = { code: string; enabled: boolean; order_rate_addon_cents?: number | null }

export type UsageOrders = {
  period_start: string
  period_end: string
  count: number
  rate_cents?: number
  amount_cents?: number
}

/** Answer of `GET organizations/:id/usage`, and each organization of a subscription's usage. */
export type OrganizationUsage = ActionAnswer<'organization_usages'> & {
  slug: string
  usable: boolean
  live_allowed: boolean
  expires_at: string | null
  plan: string | null
  resources: UsageResource[]
  modules: UsageModule[]
  orders: UsageOrders | null
}

/** A line of an invoice, or of the next one. */
export type InvoiceLine = {
  kind: string
  code?: string
  description: string
  organization_id?: string
  quantity: number
  unit_cents: number
  amount_cents: number
  period_start: string
  period_end: string
}

/** Answer of `GET subscriptions/:id/usage`. */
export type SubscriptionUsage = ActionAnswer<'subscription_usages'> & {
  plan: string
  status: string
  currency_code: string | null
  current_period_start: string | null
  current_period_end: string | null
  organizations: Array<Omit<OrganizationUsage, 'type'>>
  next_invoice: { date: string; lines: InvoiceLine[]; subtotal_cents: number; tax_included: boolean } | null
}

/** Answer of `POST organizations/:id/ask_owner`. */
export type OwnerRequest = ActionAnswer<'owner_requests'> & { sent_to: number }

/** Answer of `POST subscription_changes/preview`: what the change would do and cost. */
export type SubscriptionChangePreview = {
  type: 'subscription_changes'
  kind: string
  entitlement_code: string
  quantity_delta: number | null
  block_cents: number | null
  monthly_cents: number | null
  proration_cents: number | null
  effective_at: string | null
  status: string
  before: Record<string, unknown> | null
  after: Record<string, unknown> | null
}
