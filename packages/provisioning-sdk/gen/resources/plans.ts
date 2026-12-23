import type { Resource, ResourceId, ResourceRel, ResourceSort /* ResourceFilter */ } from '@runtime/resource'
import { ApiResource } from '@runtime/resource'

type PlanType = 'plans'
type PlanRel = ResourceRel & { type: PlanType }

export type PlanSort = Pick<Plan, 'id' | 'version' | 'platform_fee_cents'> & ResourceSort
// export type PlanFilter = Pick<Plan, 'id' | 'enterprise' | 'price_cents' | 'currency_code' | 'name' | 'code' | 'version' | 'status' | 'visibility' | 'billing_cycle'> & ResourceFilter

/**
 * The Plan object is returned as part of the response body of each successful list or retrieve API call to the /api/plans endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/plans/object
 */
interface Plan extends Resource {
  readonly type: PlanType

  /**
   * Indicates if the plan it's an enterprise one.
   */
  enterprise?: boolean | null
  /**
   * Indicates the plan price, in cents.
   * @example ```5000```
   */
  price_cents?: number | null
  /**
   * The currency used in the `price_cents` field.
   * @example ```"USD"```
   */
  currency_code?: string | null
  /**
   * An object that contains additional specifications.
   * @example ```{"foo":"bar"}```
   */
  extra?: Record<string, any> | null
  /**
   * The plan name.
   * @example ```"Developer"```
   */
  name?: string | null
  /**
   * The code of the plan. One of `sandbox`, `self_service` or `enterprise`. Empty on legacy plans.
   * @example ```"self_service"```
   */
  code?: string | null
  /**
   * The version of the plan. A new price or limit is a new version, existing subscriptions stay on theirs.
   * @example ```1```
   */
  version?: number | null
  /**
   * The status of the version. One of `draft`, `active` or `retired`.
   * @example ```"active"```
   */
  status?: string | null
  /**
   * Indicates if the version is offered to everybody (`public`) or not (`private`).
   * @example ```"public"```
   */
  visibility?: string | null
  /**
   * The monthly platform fee, in cents.
   * @example ```29900```
   */
  platform_fee_cents?: number | null
  /**
   * How often the plan is invoiced. One of `monthly`, `quarterly` or `annual`.
   * @example ```"monthly"```
   */
  billing_cycle?: string | null
  /**
   * The number of days after which an organization on this plan expires.
   * @example ```60```
   */
  expires_after_days?: number | null
  /**
   * The number of days an invoice of this plan can be paid in.
   * @example ```30```
   */
  payment_terms_days?: number | null
  /**
   * What the plan gives, by entitlement code - resources with their included quantity, block price and maximum, order rates, modules and features.
   * @example ```{"markets":{"included":10,"block_size":1,"block_cents":500,"max":30},"orders":{"rate_cents":20}}```
   */
  entitlements?: Record<string, any> | null
  /**
   * The limits associated to the plan.
   * @example ```{"markets":5,"skus":10000,"organizations":2,"memberships":5}```
   */
  limits?: Record<string, any> | null
}

class Plans extends ApiResource<Plan> {
  static readonly TYPE: PlanType = 'plans' as const

  isPlan(resource: any): resource is Plan {
    return resource.type && resource.type === Plans.TYPE
  }

  relationship(id: string | ResourceId | null): PlanRel {
    return super.relationshipOneToOne<PlanRel>(id)
  }

  relationshipToMany(...ids: string[]): PlanRel[] {
    return super.relationshipOneToMany<PlanRel>(...ids)
  }

  type(): PlanType {
    return Plans.TYPE
  }
}

const instance = new Plans()
export default instance

export type { Plan, Plans, PlanType }
