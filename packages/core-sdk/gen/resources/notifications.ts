import type { QueryParamsList, QueryParamsRetrieve, QueryParamsRetrieveByType } from '@runtime/query'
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

import type { EventStore } from './event_stores'
import type { LineItem, LineItemType } from './line_items'
import type { Order, OrderType } from './orders'
import type { ShippingMethod, ShippingMethodType } from './shipping_methods'

type NotificationType = 'notifications'
type NotificationRel = ResourceRel & { type: NotificationType }
type LineItemRel = ResourceRel & { type: LineItemType }
type OrderRel = ResourceRel & { type: OrderType }
type ShippingMethodRel = ResourceRel & { type: ShippingMethodType }

export type NotificationSort = Pick<Notification, 'id' | 'name' | 'flash'> & ResourceSort
// export type NotificationFilter = Pick<Notification, 'id' | 'name' | 'flash'> & ResourceFilter

/**
 * The Notification object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/notifications endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/notifications/object
 */
interface Notification extends Resource {
  readonly type: NotificationType

  /**
   * The internal name of the notification.
   * @example ```"DDT transport document"```
   */
  name: string
  /**
   * Indicates if the notification is temporary, valid for the ones created by external services.
   */
  flash?: boolean | null
  /**
   * An internal body of the notification.
   * @example ```{"sku":"REDHANDBAG","name":"Enjoy your free item"}```
   */
  body?: Record<string, any> | null

  notifiable?: NotificationNotifiable | null
  event_stores?: EventStore[] | null
}

interface NotificationCreate extends ResourceCreate {
  /**
   * The internal name of the notification.
   * @example ```"DDT transport document"```
   */
  name: string
  /**
   * Indicates if the notification is temporary, valid for the ones created by external services.
   */
  flash?: boolean | null
  /**
   * An internal body of the notification.
   * @example ```{"sku":"REDHANDBAG","name":"Enjoy your free item"}```
   */
  body?: Record<string, any> | null

  notifiable: LineItemRel | OrderRel | ShippingMethodRel
}

interface NotificationUpdate extends ResourceUpdate {
  /**
   * The internal name of the notification.
   * @example ```"DDT transport document"```
   */
  name?: string | null
  /**
   * Indicates if the notification is temporary, valid for the ones created by external services.
   */
  flash?: boolean | null
  /**
   * An internal body of the notification.
   * @example ```{"sku":"REDHANDBAG","name":"Enjoy your free item"}```
   */
  body?: Record<string, any> | null

  notifiable?: LineItemRel | OrderRel | ShippingMethodRel | null
}

/** A resource that `Notification.notifiable` can hold. */
type NotificationNotifiable = LineItem | Order | ShippingMethod

class Notifications extends ApiResource<Notification> {
  static readonly TYPE: NotificationType = 'notifications' as const

  async create(
    resource: NotificationCreate,
    params?: QueryParamsRetrieve<Notification>,
    options?: ResourcesConfig,
  ): Promise<Notification> {
    return this.resources.create<NotificationCreate, Notification>(
      { ...resource, type: Notifications.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: NotificationUpdate,
    params?: QueryParamsRetrieve<Notification>,
    options?: ResourcesConfig,
  ): Promise<Notification> {
    return this.resources.update<NotificationUpdate, Notification>(
      { ...resource, type: Notifications.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: Notifications.TYPE } : id, options)
  }

  async notifiable(
    notificationId: string | Notification,
    params?: QueryParamsRetrieveByType<NotificationNotifiable>,
    options?: ResourcesConfig,
  ): Promise<NotificationNotifiable> {
    const _notificationId = (notificationId as Notification).id || (notificationId as string)
    return this.resources.fetch<NotificationNotifiable>(
      { type: 'line_items' },
      `notifications/${_notificationId}/notifiable`,
      params,
      options,
    ) as unknown as NotificationNotifiable
  }

  async event_stores(
    notificationId: string | Notification,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _notificationId = (notificationId as Notification).id || (notificationId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `notifications/${_notificationId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isNotification(resource: any): resource is Notification {
    return resource.type && resource.type === Notifications.TYPE
  }

  relationship(id: string | ResourceId | null): NotificationRel {
    return super.relationshipOneToOne<NotificationRel>(id)
  }

  relationshipToMany(...ids: string[]): NotificationRel[] {
    return super.relationshipOneToMany<NotificationRel>(...ids)
  }

  type(): NotificationType {
    return Notifications.TYPE
  }
}

const instance = new Notifications()
export default instance

export type {
  Notification,
  NotificationCreate,
  NotificationNotifiable,
  Notifications,
  NotificationType,
  NotificationUpdate,
}
