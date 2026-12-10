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
import type { EventStore } from './event_stores'
import type { Promotion, PromotionType } from './promotions'

type OrderAmountPromotionRuleType = 'order_amount_promotion_rules'
type OrderAmountPromotionRuleRel = ResourceRel & { type: OrderAmountPromotionRuleType }
type PromotionRel = ResourceRel & { type: PromotionType }

export type OrderAmountPromotionRuleSort = Pick<OrderAmountPromotionRule, 'id'> & ResourceSort
// export type OrderAmountPromotionRuleFilter = Pick<OrderAmountPromotionRule, 'id'> & ResourceFilter

/**
 * The Order amount promotion rule object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/order_amount_promotion_rules endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/order_amount_promotion_rules/object
 */
interface OrderAmountPromotionRule extends Resource {
  readonly type: OrderAmountPromotionRuleType

  /**
   * Apply the promotion only when order is over this amount, in cents.
   * @example ```1000```
   */
  order_amount_cents?: number | null
  /**
   * Apply the promotion only when order is over this amount, float.
   * @example ```10```
   */
  order_amount_float?: number | null
  /**
   * Apply the promotion only when order is over this amount, formatted.
   * @example ```"€10,00"```
   */
  formatted_order_amount?: string | null
  /**
   * Send this attribute if you want to compare the specified amount with order's subtotal (excluding discounts, if any).
   * @example ```true```
   */
  use_subtotal?: boolean | null

  promotion?: Promotion | null
  event_stores?: EventStore[] | null
}

interface OrderAmountPromotionRuleCreate extends ResourceCreate {
  /**
   * Apply the promotion only when order is over this amount, in cents.
   * @example ```1000```
   */
  order_amount_cents?: number | null
  /**
   * Send this attribute if you want to compare the specified amount with order's subtotal (excluding discounts, if any).
   * @example ```true```
   */
  use_subtotal?: boolean | null

  promotion: PromotionRel
}

interface OrderAmountPromotionRuleUpdate extends ResourceUpdate {
  /**
   * Apply the promotion only when order is over this amount, in cents.
   * @example ```1000```
   */
  order_amount_cents?: number | null
  /**
   * Send this attribute if you want to compare the specified amount with order's subtotal (excluding discounts, if any).
   * @example ```true```
   */
  use_subtotal?: boolean | null

  promotion?: PromotionRel | null
}

class OrderAmountPromotionRules extends ApiResource<OrderAmountPromotionRule> {
  static readonly TYPE: OrderAmountPromotionRuleType = 'order_amount_promotion_rules' as const

  async create(
    resource: OrderAmountPromotionRuleCreate,
    params?: QueryParamsRetrieve<OrderAmountPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<OrderAmountPromotionRule> {
    return this.resources.create<OrderAmountPromotionRuleCreate, OrderAmountPromotionRule>(
      { ...resource, type: OrderAmountPromotionRules.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: OrderAmountPromotionRuleUpdate,
    params?: QueryParamsRetrieve<OrderAmountPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<OrderAmountPromotionRule> {
    return this.resources.update<OrderAmountPromotionRuleUpdate, OrderAmountPromotionRule>(
      { ...resource, type: OrderAmountPromotionRules.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: OrderAmountPromotionRules.TYPE } : id, options)
  }

  async promotion(
    orderAmountPromotionRuleId: string | OrderAmountPromotionRule,
    params?: QueryParamsRetrieve<Promotion>,
    options?: ResourcesConfig,
  ): Promise<Promotion> {
    const _orderAmountPromotionRuleId =
      (orderAmountPromotionRuleId as OrderAmountPromotionRule).id || (orderAmountPromotionRuleId as string)
    return this.resources.fetch<Promotion>(
      { type: 'promotions' },
      `order_amount_promotion_rules/${_orderAmountPromotionRuleId}/promotion`,
      params,
      options,
    ) as unknown as Promotion
  }

  async event_stores(
    orderAmountPromotionRuleId: string | OrderAmountPromotionRule,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _orderAmountPromotionRuleId =
      (orderAmountPromotionRuleId as OrderAmountPromotionRule).id || (orderAmountPromotionRuleId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `order_amount_promotion_rules/${_orderAmountPromotionRuleId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isOrderAmountPromotionRule(resource: any): resource is OrderAmountPromotionRule {
    return resource.type && resource.type === OrderAmountPromotionRules.TYPE
  }

  relationship(id: string | ResourceId | null): OrderAmountPromotionRuleRel {
    return super.relationshipOneToOne<OrderAmountPromotionRuleRel>(id)
  }

  relationshipToMany(...ids: string[]): OrderAmountPromotionRuleRel[] {
    return super.relationshipOneToMany<OrderAmountPromotionRuleRel>(...ids)
  }

  type(): OrderAmountPromotionRuleType {
    return OrderAmountPromotionRules.TYPE
  }
}

const instance = new OrderAmountPromotionRules()
export default instance

export type {
  OrderAmountPromotionRule,
  OrderAmountPromotionRuleCreate,
  OrderAmountPromotionRules,
  OrderAmountPromotionRuleType,
  OrderAmountPromotionRuleUpdate,
}
