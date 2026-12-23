import type { QueryParamsList, QueryParamsRetrieve } from '@runtime/query'
import type {
  ListResponse,
  Resource,
  ResourceCreate,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
  ResourceUpdate,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'
import type {
  SetupIntent,
  SubscriptionEnding,
  SubscriptionPayment,
  SubscriptionPaymentMethod,
  SubscriptionPaymentMethodDataType,
  SubscriptionUpgradeDataType,
  SubscriptionUpgraded,
  SubscriptionUpgradePreview,
  SubscriptionUsage,
} from '../../src/actions'
import type { Invoice } from './invoices'
import type { Plan, PlanType } from './plans'
import type { SubscriptionChange } from './subscription_changes'
import type { SubscriptionUser } from './subscription_users'

type SubscriptionType = 'subscriptions'
type SubscriptionRel = ResourceRel & { type: SubscriptionType }
type PlanRel = ResourceRel & { type: PlanType }

export type SubscriptionSort = Pick<Subscription, 'id' | 'status' | 'current_period_start' | 'current_period_end'> &
  ResourceSort
// export type SubscriptionFilter = Pick<Subscription, 'id' | 'plan_type' | 'status' | 'stripe_id' | 'cancellable' | 'account_type' | 'current_period_start' | 'current_period_end' | 'canceled_at' | 'collection_method'> & ResourceFilter

/**
 * The Subscription object is returned as part of the response body of each successful list, retrieve, create or update API call to the /api/subscriptions endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/subscriptions/object
 */
interface Subscription extends Resource {
  readonly type: SubscriptionType

  /**
   * The plan type associated to this subscription.
   * @example ```"developer"```
   */
  plan_type: string
  /**
   * The subscription status. One of `draft` (default), `pending`, `activated`, `expired`, `canceled` or `error` for a legacy subscription. One of `active`, `past_due`, `suspended`, `cancelling`, `canceled` or `expired` for a subscription on a plan version.
   * @example ```"pending"```
   */
  status:
    | 'draft'
    | 'pending'
    | 'activated'
    | 'expired'
    | 'canceled'
    | 'error'
    | 'active'
    | 'past_due'
    | 'suspended'
    | 'cancelling'
  /**
   * The Stripe identifier of the subscription.
   * @example ```"sub_097542425"```
   */
  stripe_id?: string | null
  /**
   * The number of current organizations, markets, memberships, and SKUs associated with the subscription.
   * @example ```{"organizations":1,"markets":0,"memberships":0,"skus":0}```
   */
  totals?: Record<string, any> | null
  /**
   * Indicates if the subscription can be cancelled.
   * @example ```true```
   */
  cancellable?: boolean | null
  /**
   * Indicates the billing context associated to the subscription.
   * @example ```"inc"```
   */
  account_type?: string | null
  /**
   * The start of the current billing period.
   * @example ```"2027-01-01T00:00:00.000Z"```
   */
  current_period_start?: string | null
  /**
   * The end of the current billing period.
   * @example ```"2027-01-31T23:59:59.000Z"```
   */
  current_period_end?: string | null
  /**
   * The date the subscription was canceled.
   * @example ```"2027-03-01T00:00:00.000Z"```
   */
  canceled_at?: string | null
  /**
   * The monthly platform fee, in cents - the one of the contract if it has its own, otherwise the one of the plan.
   * @example ```29900```
   */
  platform_fee_cents?: number | null
  /**
   * How often the subscription is invoiced. One of `monthly`, `quarterly` or `annual`.
   * @example ```"monthly"```
   */
  billing_cycle?: string | null
  /**
   * The number of days an invoice can be paid in.
   * @example ```30```
   */
  payment_terms_days?: number | null
  /**
   * The currency of the subscription, the one of its plan.
   * @example ```"USD"```
   */
  currency_code?: string | null
  /**
   * How the subscription is paid. One of `charge_automatically` (card) or `send_invoice` (bank transfer).
   * @example ```"charge_automatically"```
   */
  collection_method?: string | null
  /**
   * The email invoices and payment alerts are sent to.
   * @example ```"billing@commercelayer.io"```
   */
  payer_email?: string | null
  /**
   * The billing details shown on every invoice.
   * @example ```{"address_name":"ACME Inc","address_line1":"1 Main St","address_country":"US"}```
   */
  billing_address?: Record<string, any> | null
  /**
   * The card on file - brand, last four digits and expiry.
   * @example ```{"brand":"visa","last4":"4242","exp_month":8,"exp_year":2028}```
   */
  payment_method?: Record<string, any> | null
  /**
   * The values of the contract that replace the ones of the plan, each with its validity. Enterprise only.
   * @example ```[{"code":"orders","key":"rate_cents","value":12,"valid_from":"2027-01-01","valid_until":"2027-12-31"}]```
   */
  overrides?: Array<Record<string, any>> | null
  /**
   * Indicates if the organizations of the subscription can be used in live mode.
   * @example ```true```
   */
  live_allowed?: boolean | null

  invoices?: Invoice[] | null
  subscription_changes?: SubscriptionChange[] | null
  subscription_users?: SubscriptionUser[] | null
  plan?: Plan | null
  /**
   * @deprecated Target resource not available in the current API version.
   */
  billing_profile?: object
}

interface SubscriptionCreate extends ResourceCreate {
  plan: PlanRel
  /**
   * @deprecated Target resource not available in the current API version.
   */
  billing_profile?: object
}

interface SubscriptionUpdate extends ResourceUpdate {
  /**
   * The email invoices and payment alerts are sent to.
   * @example ```"billing@commercelayer.io"```
   */
  payer_email?: string | null
  /**
   * The billing details shown on every invoice.
   * @example ```{"address_name":"ACME Inc","address_line1":"1 Main St","address_country":"US"}```
   */
  billing_address?: Record<string, any> | null
}

class Subscriptions extends ApiResource<Subscription> {
  static readonly TYPE: SubscriptionType = 'subscriptions' as const

  async create(
    resource: SubscriptionCreate,
    params?: QueryParamsRetrieve<Subscription>,
    options?: ResourcesConfig,
  ): Promise<Subscription> {
    return this.resources.create<SubscriptionCreate, Subscription>(
      { ...resource, type: Subscriptions.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: SubscriptionUpdate,
    params?: QueryParamsRetrieve<Subscription>,
    options?: ResourcesConfig,
  ): Promise<Subscription> {
    return this.resources.update<SubscriptionUpdate, Subscription>(
      { ...resource, type: Subscriptions.TYPE },
      params,
      options,
    )
  }

  async invoices(
    subscriptionId: string | Subscription,
    params?: QueryParamsList<Invoice>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Invoice>> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.fetch<Invoice>(
      { type: 'invoices' },
      `subscriptions/${_subscriptionId}/invoices`,
      params,
      options,
    ) as unknown as ListResponse<Invoice>
  }

  async subscription_changes(
    subscriptionId: string | Subscription,
    params?: QueryParamsList<SubscriptionChange>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<SubscriptionChange>> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.fetch<SubscriptionChange>(
      { type: 'subscription_changes' },
      `subscriptions/${_subscriptionId}/subscription_changes`,
      params,
      options,
    ) as unknown as ListResponse<SubscriptionChange>
  }

  async subscription_users(
    subscriptionId: string | Subscription,
    params?: QueryParamsList<SubscriptionUser>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<SubscriptionUser>> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.fetch<SubscriptionUser>(
      { type: 'subscription_users' },
      `subscriptions/${_subscriptionId}/subscription_users`,
      params,
      options,
    ) as unknown as ListResponse<SubscriptionUser>
  }

  async plan(
    subscriptionId: string | Subscription,
    params?: QueryParamsRetrieve<Plan>,
    options?: ResourcesConfig,
  ): Promise<Plan> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.fetch<Plan>(
      { type: 'plans' },
      `subscriptions/${_subscriptionId}/plan`,
      params,
      options,
    ) as unknown as Plan
  }

  async setup_intent(subscriptionId: string | Subscription, options?: ResourcesConfig): Promise<SetupIntent> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SetupIntent>('POST', `subscriptions/${_subscriptionId}/setup_intent`, {}, options)
  }

  async payment_method(
    subscriptionId: string | Subscription,
    payload: SubscriptionPaymentMethodDataType,
    options?: ResourcesConfig,
  ): Promise<SubscriptionPaymentMethod> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionPaymentMethod>(
      'POST',
      `subscriptions/${_subscriptionId}/payment_method`,
      { ...payload },
      options,
    )
  }

  async usage(subscriptionId: string | Subscription, options?: ResourcesConfig): Promise<SubscriptionUsage> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionUsage>('GET', `subscriptions/${_subscriptionId}/usage`, undefined, options)
  }

  async cancel(subscriptionId: string | Subscription, options?: ResourcesConfig): Promise<SubscriptionEnding> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionEnding>('POST', `subscriptions/${_subscriptionId}/cancel`, {}, options)
  }

  async resume(subscriptionId: string | Subscription, options?: ResourcesConfig): Promise<SubscriptionEnding> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionEnding>('POST', `subscriptions/${_subscriptionId}/resume`, {}, options)
  }

  async pay(subscriptionId: string | Subscription, options?: ResourcesConfig): Promise<SubscriptionPayment> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionPayment>('POST', `subscriptions/${_subscriptionId}/pay`, {}, options)
  }

  async upgrade(
    subscriptionId: string | Subscription,
    payload: SubscriptionUpgradeDataType,
    options?: ResourcesConfig,
  ): Promise<SubscriptionUpgraded> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionUpgraded>(
      'POST',
      `subscriptions/${_subscriptionId}/upgrade`,
      { ...payload },
      options,
    )
  }

  async upgrade_preview(
    subscriptionId: string | Subscription,
    payload: SubscriptionUpgradeDataType,
    options?: ResourcesConfig,
  ): Promise<SubscriptionUpgradePreview> {
    const _subscriptionId = (subscriptionId as Subscription).id || (subscriptionId as string)
    return this.resources.action<SubscriptionUpgradePreview>(
      'POST',
      `subscriptions/${_subscriptionId}/upgrade/preview`,
      { ...payload },
      options,
    )
  }

  isSubscription(resource: any): resource is Subscription {
    return resource.type && resource.type === Subscriptions.TYPE
  }

  relationship(id: string | ResourceId | null): SubscriptionRel {
    return super.relationshipOneToOne<SubscriptionRel>(id)
  }

  relationshipToMany(...ids: string[]): SubscriptionRel[] {
    return super.relationshipOneToMany<SubscriptionRel>(...ids)
  }

  type(): SubscriptionType {
    return Subscriptions.TYPE
  }
}

const instance = new Subscriptions()
export default instance

export type { Subscription, SubscriptionCreate, Subscriptions, SubscriptionType, SubscriptionUpdate }
