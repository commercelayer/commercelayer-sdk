import type { QueryParamsRetrieve } from '@runtime/query'
import type {
  Resource,
  ResourceCreate,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'
import type { SubscriptionChangePreview, SubscriptionChangePreviewDataType } from '../../src/actions'
import type { Organization, OrganizationType } from './organizations'
import type { Subscription } from './subscriptions'

type SubscriptionChangeType = 'subscription_changes'
type SubscriptionChangeRel = ResourceRel & { type: SubscriptionChangeType }
type OrganizationRel = ResourceRel & { type: OrganizationType }

export type SubscriptionChangeSort = Pick<SubscriptionChange, 'id' | 'effective_at' | 'applied_at'> & ResourceSort
// export type SubscriptionChangeFilter = Pick<SubscriptionChange, 'id' | 'kind' | 'entitlement_code' | 'effective_at' | 'applied_at'> & ResourceFilter

/**
 * The Subscription change object is returned as part of the response body of each successful list, retrieve or create API call to the /api/subscription_changes endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/subscription_changes/object
 */
interface SubscriptionChange extends Resource {
  readonly type: SubscriptionChangeType

  /**
   * The kind of change. One of `add` (blocks of a resource are added), `release` (blocks are given back at the end of the period), `enable` or `disable` (a module is switched on or off). A `plan` change is written by an upgrade and cannot be created.
   * @example ```"add"```
   */
  kind: 'add' | 'release' | 'enable' | 'disable'
  /**
   * The resource or the module the change is about.
   * @example ```"markets"```
   */
  entitlement_code: string
  /**
   * The units the change adds (positive) or releases (negative).
   * @example ```5```
   */
  quantity_delta?: number | null
  /**
   * The monthly price of one block when the change was made, in cents.
   * @example ```500```
   */
  block_cents?: number | null
  /**
   * What the change adds to (or takes from) the price of a month, in cents.
   * @example ```2500```
   */
  monthly_cents?: number | null
  /**
   * For blocks that are added, the amount for the days left in the current period, in cents. It goes on the next invoice.
   * @example ```1000```
   */
  proration_cents?: number | null
  /**
   * One of `applied` or `pending` (a release that waits for the end of the period).
   * @example ```"applied"```
   */
  status?: 'applied' | 'pending' | null
  /**
   * The date the change takes effect.
   * @example ```"2027-01-19T10:00:00.000Z"```
   */
  effective_at?: string | null
  /**
   * The date the change was applied to the organization. Empty while it is pending.
   * @example ```"2027-01-19T10:00:00.000Z"```
   */
  applied_at?: string | null
  /**
   * What the organization had for this entitlement before the change.
   * @example ```{"added":5}```
   */
  before?: Record<string, any> | null
  /**
   * What the organization has for this entitlement after the change.
   * @example ```{"added":10}```
   */
  after?: Record<string, any> | null

  organization?: Organization | null
  subscription?: Subscription | null
}

interface SubscriptionChangeCreate extends ResourceCreate {
  /**
   * The kind of change. One of `add` (blocks of a resource are added), `release` (blocks are given back at the end of the period), `enable` or `disable` (a module is switched on or off). A `plan` change is written by an upgrade and cannot be created.
   * @example ```"add"```
   */
  kind: 'add' | 'release' | 'enable' | 'disable'
  /**
   * The resource or the module the change is about.
   * @example ```"markets"```
   */
  entitlement_code: string
  /**
   * The units to add or to release. Always positive, and a multiple of the block the plan sells.
   * @example ```5```
   */
  quantity?: number | null

  organization: OrganizationRel
}

class SubscriptionChanges extends ApiResource<SubscriptionChange> {
  static readonly TYPE: SubscriptionChangeType = 'subscription_changes' as const

  async create(
    resource: SubscriptionChangeCreate,
    params?: QueryParamsRetrieve<SubscriptionChange>,
    options?: ResourcesConfig,
  ): Promise<SubscriptionChange> {
    return this.resources.create<SubscriptionChangeCreate, SubscriptionChange>(
      { ...resource, type: SubscriptionChanges.TYPE },
      params,
      options,
    )
  }

  async organization(
    subscriptionChangeId: string | SubscriptionChange,
    params?: QueryParamsRetrieve<Organization>,
    options?: ResourcesConfig,
  ): Promise<Organization> {
    const _subscriptionChangeId = (subscriptionChangeId as SubscriptionChange).id || (subscriptionChangeId as string)
    return this.resources.fetch<Organization>(
      { type: 'organizations' },
      `subscription_changes/${_subscriptionChangeId}/organization`,
      params,
      options,
    ) as unknown as Organization
  }

  async subscription(
    subscriptionChangeId: string | SubscriptionChange,
    params?: QueryParamsRetrieve<Subscription>,
    options?: ResourcesConfig,
  ): Promise<Subscription> {
    const _subscriptionChangeId = (subscriptionChangeId as SubscriptionChange).id || (subscriptionChangeId as string)
    return this.resources.fetch<Subscription>(
      { type: 'subscriptions' },
      `subscription_changes/${_subscriptionChangeId}/subscription`,
      params,
      options,
    ) as unknown as Subscription
  }

  async preview(
    payload: SubscriptionChangePreviewDataType,
    options?: ResourcesConfig,
  ): Promise<SubscriptionChangePreview> {
    return this.resources.action<SubscriptionChangePreview>(
      'POST',
      `subscription_changes/preview`,
      { ...payload },
      options,
    )
  }

  isSubscriptionChange(resource: any): resource is SubscriptionChange {
    return resource.type && resource.type === SubscriptionChanges.TYPE
  }

  relationship(id: string | ResourceId | null): SubscriptionChangeRel {
    return super.relationshipOneToOne<SubscriptionChangeRel>(id)
  }

  relationshipToMany(...ids: string[]): SubscriptionChangeRel[] {
    return super.relationshipOneToMany<SubscriptionChangeRel>(...ids)
  }

  type(): SubscriptionChangeType {
    return SubscriptionChanges.TYPE
  }
}

const instance = new SubscriptionChanges()
export default instance

export type { SubscriptionChange, SubscriptionChangeCreate, SubscriptionChanges, SubscriptionChangeType }
