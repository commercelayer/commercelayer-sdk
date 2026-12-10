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
import type { Adjustment, AdjustmentType } from './adjustments'
import type { Bundle, BundleType } from './bundles'
import type { EventStore } from './event_stores'
import type { LineItem } from './line_items'
import type { OrderSubscription, OrderSubscriptionType } from './order_subscriptions'
import type { Sku, SkuType } from './skus'

type OrderSubscriptionItemType = 'order_subscription_items'
type OrderSubscriptionItemRel = ResourceRel & { type: OrderSubscriptionItemType }
type OrderSubscriptionRel = ResourceRel & { type: OrderSubscriptionType }
type SkuRel = ResourceRel & { type: SkuType }
type BundleRel = ResourceRel & { type: BundleType }
type AdjustmentRel = ResourceRel & { type: AdjustmentType }

export type OrderSubscriptionItemSort = Pick<OrderSubscriptionItem, 'id' | 'quantity' | 'unit_amount_cents'> &
  ResourceSort
// export type OrderSubscriptionItemFilter = Pick<OrderSubscriptionItem, 'id' | 'quantity' | 'unit_amount_cents'> & ResourceFilter

/**
 * The Order subscription item object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/order_subscription_items endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/order_subscription_items/object
 */
interface OrderSubscriptionItem extends Resource {
  readonly type: OrderSubscriptionItemType

  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null
  /**
   * The code of the associated bundle.
   * @example ```"BUNDLEMM000000FFFFFFXLXX"```
   */
  bundle_code?: string | null
  /**
   * The subscription item quantity.
   * @example ```4```
   */
  quantity: number
  /**
   * The unit amount of the subscription item, in cents.
   * @example ```9900```
   */
  unit_amount_cents?: number | null
  /**
   * The unit amount of the subscription item, float. This can be useful to track the purchase on thrid party systems, e.g Google Analyitcs Enhanced Ecommerce.
   * @example ```99```
   */
  unit_amount_float?: number | null
  /**
   * The unit amount of the subscription item, formatted. This can be useful to display the amount with currency in you views.
   * @example ```"€99,00"```
   */
  formatted_unit_amount?: string | null
  /**
   * Calculated as unit amount x quantity amount, in cents.
   * @example ```18800```
   */
  total_amount_cents?: number | null
  /**
   * Calculated as unit amount x quantity amount, float. This can be useful to track the purchase on thrid party systems, e.g Google Analyitcs Enhanced Ecommerce.
   * @example ```188```
   */
  total_amount_float: number
  /**
   * Calculated as unit amount x quantity amount, formatted. This can be useful to display the amount with currency in you views.
   * @example ```"€188,00"```
   */
  formatted_total_amount?: string | null

  order_subscription?: OrderSubscription | null
  item?: OrderSubscriptionItemItem | null
  sku?: Sku | null
  bundle?: Bundle | null
  adjustment?: Adjustment | null
  source_line_item?: LineItem | null
  event_stores?: EventStore[] | null
}

interface OrderSubscriptionItemCreate extends ResourceCreate {
  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null
  /**
   * The code of the associated bundle.
   * @example ```"BUNDLEMM000000FFFFFFXLXX"```
   */
  bundle_code?: string | null
  /**
   * The subscription item quantity.
   * @example ```4```
   */
  quantity: number
  /**
   * The unit amount of the subscription item, in cents.
   * @example ```9900```
   */
  unit_amount_cents?: number | null

  order_subscription: OrderSubscriptionRel
  item: SkuRel | BundleRel | AdjustmentRel
  sku?: SkuRel | null
  bundle?: BundleRel | null
  adjustment?: AdjustmentRel | null
}

interface OrderSubscriptionItemUpdate extends ResourceUpdate {
  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null
  /**
   * The code of the associated bundle.
   * @example ```"BUNDLEMM000000FFFFFFXLXX"```
   */
  bundle_code?: string | null
  /**
   * The subscription item quantity.
   * @example ```4```
   */
  quantity?: number | null
  /**
   * The unit amount of the subscription item, in cents.
   * @example ```9900```
   */
  unit_amount_cents?: number | null
}

/** A resource that `OrderSubscriptionItem.item` can hold. */
type OrderSubscriptionItemItem = Sku | Bundle | Adjustment

class OrderSubscriptionItems extends ApiResource<OrderSubscriptionItem> {
  static readonly TYPE: OrderSubscriptionItemType = 'order_subscription_items' as const

  async create(
    resource: OrderSubscriptionItemCreate,
    params?: QueryParamsRetrieve<OrderSubscriptionItem>,
    options?: ResourcesConfig,
  ): Promise<OrderSubscriptionItem> {
    return this.resources.create<OrderSubscriptionItemCreate, OrderSubscriptionItem>(
      { ...resource, type: OrderSubscriptionItems.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: OrderSubscriptionItemUpdate,
    params?: QueryParamsRetrieve<OrderSubscriptionItem>,
    options?: ResourcesConfig,
  ): Promise<OrderSubscriptionItem> {
    return this.resources.update<OrderSubscriptionItemUpdate, OrderSubscriptionItem>(
      { ...resource, type: OrderSubscriptionItems.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: OrderSubscriptionItems.TYPE } : id, options)
  }

  async order_subscription(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieve<OrderSubscription>,
    options?: ResourcesConfig,
  ): Promise<OrderSubscription> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<OrderSubscription>(
      { type: 'order_subscriptions' },
      `order_subscription_items/${_orderSubscriptionItemId}/order_subscription`,
      params,
      options,
    ) as unknown as OrderSubscription
  }

  async item(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieveByType<OrderSubscriptionItemItem>,
    options?: ResourcesConfig,
  ): Promise<OrderSubscriptionItemItem> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<OrderSubscriptionItemItem>(
      { type: 'skus' },
      `order_subscription_items/${_orderSubscriptionItemId}/item`,
      params,
      options,
    ) as unknown as OrderSubscriptionItemItem
  }

  async sku(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieve<Sku>,
    options?: ResourcesConfig,
  ): Promise<Sku> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<Sku>(
      { type: 'skus' },
      `order_subscription_items/${_orderSubscriptionItemId}/sku`,
      params,
      options,
    ) as unknown as Sku
  }

  async bundle(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieve<Bundle>,
    options?: ResourcesConfig,
  ): Promise<Bundle> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<Bundle>(
      { type: 'bundles' },
      `order_subscription_items/${_orderSubscriptionItemId}/bundle`,
      params,
      options,
    ) as unknown as Bundle
  }

  async adjustment(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieve<Adjustment>,
    options?: ResourcesConfig,
  ): Promise<Adjustment> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<Adjustment>(
      { type: 'adjustments' },
      `order_subscription_items/${_orderSubscriptionItemId}/adjustment`,
      params,
      options,
    ) as unknown as Adjustment
  }

  async source_line_item(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<LineItem>(
      { type: 'line_items' },
      `order_subscription_items/${_orderSubscriptionItemId}/source_line_item`,
      params,
      options,
    ) as unknown as LineItem
  }

  async event_stores(
    orderSubscriptionItemId: string | OrderSubscriptionItem,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _orderSubscriptionItemId =
      (orderSubscriptionItemId as OrderSubscriptionItem).id || (orderSubscriptionItemId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `order_subscription_items/${_orderSubscriptionItemId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isOrderSubscriptionItem(resource: any): resource is OrderSubscriptionItem {
    return resource.type && resource.type === OrderSubscriptionItems.TYPE
  }

  relationship(id: string | ResourceId | null): OrderSubscriptionItemRel {
    return super.relationshipOneToOne<OrderSubscriptionItemRel>(id)
  }

  relationshipToMany(...ids: string[]): OrderSubscriptionItemRel[] {
    return super.relationshipOneToMany<OrderSubscriptionItemRel>(...ids)
  }

  type(): OrderSubscriptionItemType {
    return OrderSubscriptionItems.TYPE
  }
}

const instance = new OrderSubscriptionItems()
export default instance

export type {
  OrderSubscriptionItem,
  OrderSubscriptionItemCreate,
  OrderSubscriptionItemItem,
  OrderSubscriptionItems,
  OrderSubscriptionItemType,
  OrderSubscriptionItemUpdate,
}
