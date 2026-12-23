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

import type { Subscription, SubscriptionType } from './subscriptions'

type SubscriptionUserType = 'subscription_users'
type SubscriptionUserRel = ResourceRel & { type: SubscriptionUserType }
type SubscriptionRel = ResourceRel & { type: SubscriptionType }

export type SubscriptionUserSort = Pick<SubscriptionUser, 'id'> & ResourceSort
// export type SubscriptionUserFilter = Pick<SubscriptionUser, 'id' | 'user_email' | 'status'> & ResourceFilter

/**
 * The Subscription user object is returned as part of the response body of each successful list, retrieve, create or delete API call to the /api/subscription_users endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/subscription_users/object
 */
interface SubscriptionUser extends Resource {
  readonly type: SubscriptionUserType

  /**
   * The email of the owner. When it belongs to a registered user the owner is active at once, otherwise it stays pending until that email signs up.
   * @example ```"commercelayer@commercelayer.io"```
   */
  user_email: string
  /**
   * The first name of the owner.
   * @example ```"John"```
   */
  user_first_name?: string | null
  /**
   * The last name of the owner.
   * @example ```"Doe"```
   */
  user_last_name?: string | null
  /**
   * The owner status. One of `pending` (default) or `active`.
   * @example ```"active"```
   */
  status: 'pending' | 'active'

  subscription?: Subscription | null
}

interface SubscriptionUserCreate extends ResourceCreate {
  /**
   * The email of the owner. When it belongs to a registered user the owner is active at once, otherwise it stays pending until that email signs up.
   * @example ```"commercelayer@commercelayer.io"```
   */
  user_email: string

  subscription: SubscriptionRel
}

class SubscriptionUsers extends ApiResource<SubscriptionUser> {
  static readonly TYPE: SubscriptionUserType = 'subscription_users' as const

  async create(
    resource: SubscriptionUserCreate,
    params?: QueryParamsRetrieve<SubscriptionUser>,
    options?: ResourcesConfig,
  ): Promise<SubscriptionUser> {
    return this.resources.create<SubscriptionUserCreate, SubscriptionUser>(
      { ...resource, type: SubscriptionUsers.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: SubscriptionUsers.TYPE } : id, options)
  }

  async subscription(
    subscriptionUserId: string | SubscriptionUser,
    params?: QueryParamsRetrieve<Subscription>,
    options?: ResourcesConfig,
  ): Promise<Subscription> {
    const _subscriptionUserId = (subscriptionUserId as SubscriptionUser).id || (subscriptionUserId as string)
    return this.resources.fetch<Subscription>(
      { type: 'subscriptions' },
      `subscription_users/${_subscriptionUserId}/subscription`,
      params,
      options,
    ) as unknown as Subscription
  }

  isSubscriptionUser(resource: any): resource is SubscriptionUser {
    return resource.type && resource.type === SubscriptionUsers.TYPE
  }

  relationship(id: string | ResourceId | null): SubscriptionUserRel {
    return super.relationshipOneToOne<SubscriptionUserRel>(id)
  }

  relationshipToMany(...ids: string[]): SubscriptionUserRel[] {
    return super.relationshipOneToMany<SubscriptionUserRel>(...ids)
  }

  type(): SubscriptionUserType {
    return SubscriptionUsers.TYPE
  }
}

const instance = new SubscriptionUsers()
export default instance

export type { SubscriptionUser, SubscriptionUserCreate, SubscriptionUsers, SubscriptionUserType }
