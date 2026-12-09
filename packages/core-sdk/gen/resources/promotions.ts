import type { QueryParamsList, QueryParamsRetrieve } from '@runtime/query'
import type {
  ListResponse,
  Resource,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'
import type { Attachment } from './attachments'
import type { BuyXPayYPromotion } from './buy_x_pay_y_promotions'
import type { CouponCodesPromotionRule } from './coupon_codes_promotion_rules'
import type { Coupon } from './coupons'
import type { CustomPromotionRule } from './custom_promotion_rules'
import type { EventStore } from './event_stores'
import type { Event } from './events'
import type { ExternalPromotion } from './external_promotions'
import type { FixedAmountPromotion } from './fixed_amount_promotions'
import type { FixedPricePromotion } from './fixed_price_promotions'
import type { FlexPromotion } from './flex_promotions'
import type { FreeGiftPromotion } from './free_gift_promotions'
import type { FreeShippingPromotion } from './free_shipping_promotions'
import type { Market } from './markets'
import type { OrderAmountPromotionRule } from './order_amount_promotion_rules'
import type { PercentageDiscountPromotion } from './percentage_discount_promotions'
import type { PromotionRule } from './promotion_rules'
import type { SkuListPromotionRule } from './sku_list_promotion_rules'
import type { SkuList } from './sku_lists'
import type { Tag } from './tags'

type PromotionType =
  | 'promotions'
  | 'buy_x_pay_y_promotions'
  | 'external_promotions'
  | 'fixed_amount_promotions'
  | 'fixed_price_promotions'
  | 'flex_promotions'
  | 'free_gift_promotions'
  | 'free_shipping_promotions'
  | 'percentage_discount_promotions'
type PromotionRel = ResourceRel & { type: PromotionType }

export type PromotionSort = Pick<
  PromotionBase,
  | 'id'
  | 'name'
  | 'currency_code'
  | 'exclusive'
  | 'priority'
  | 'starts_at'
  | 'expires_at'
  | 'total_usage_limit'
  | 'total_usage_count'
  | 'total_usage_reached'
  | 'disabled_at'
> &
  ResourceSort
// export type PromotionFilter = Pick<Promotion, 'id' | 'name' | 'currency_code' | 'exclusive' | 'priority' | 'starts_at' | 'expires_at' | 'total_usage_limit' | 'total_usage_count' | 'total_usage_reached' | 'disabled_at'> & ResourceFilter

/**
 * The Promotion object is returned as part of the response body of each successful list or retrieve API call to the /api/promotions endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/promotions/object
 */
type Promotion =
  | BuyXPayYPromotion
  | ExternalPromotion
  | FixedAmountPromotion
  | FixedPricePromotion
  | FlexPromotion
  | FreeGiftPromotion
  | FreeShippingPromotion
  | PercentageDiscountPromotion

interface PromotionBase extends Resource {
  readonly type: PromotionType

  /**
   * The promotion's internal name.
   * @example ```"Personal promotion"```
   */
  name: string
  /**
   * The international 3-letter currency code as defined by the ISO 4217 standard.
   * @example ```"EUR"```
   */
  currency_code?: string | null
  /**
   * Indicates if the promotion will be applied exclusively, based on its priority score.
   * @example ```true```
   */
  exclusive?: boolean | null
  /**
   * The priority assigned to the promotion (lower means higher priority).
   * @example ```2```
   */
  priority?: number | null
  /**
   * The activation date/time of this promotion.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  starts_at: string
  /**
   * The expiration date/time of this promotion (must be after starts_at).
   * @example ```"2018-01-02T12:00:00.000Z"```
   */
  expires_at: string
  /**
   * The total number of times this promotion can be applied. When 'null' it means promotion can be applied infinite times.
   * @example ```5```
   */
  total_usage_limit?: number | null
  /**
   * The number of times this promotion has been applied.
   * @example ```2```
   */
  total_usage_count?: number | null
  /**
   * Indicates if the promotion has been applied the total number of allowed times.
   */
  total_usage_reached?: boolean | null
  /**
   * Indicates if the promotion is active (enabled and not expired).
   * @example ```true```
   */
  active?: boolean | null
  /**
   * The promotion status. One of 'disabled', 'expired', 'pending', 'active', or 'inactive'.
   * @example ```"pending"```
   */
  status?: 'disabled' | 'expired' | 'pending' | 'active' | 'inactive' | null
  /**
   * The weight of the promotion, computed by exclusivity, priority, type and start time. Determines the order of application, higher weight apply first.
   * @example ```112```
   */
  weight?: number | null
  /**
   * The total number of coupons created for this promotion.
   * @example ```2```
   */
  coupons_count?: number | null
  /**
   * Time at which this resource was disabled.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  disabled_at?: string | null

  market?: Market | null
  promotion_rules?: PromotionRule[] | null
  order_amount_promotion_rule?: OrderAmountPromotionRule | null
  sku_list_promotion_rule?: SkuListPromotionRule | null
  coupon_codes_promotion_rule?: CouponCodesPromotionRule | null
  custom_promotion_rule?: CustomPromotionRule | null
  sku_list?: SkuList | null
  coupons?: Coupon[] | null
  attachments?: Attachment[] | null
  events?: Event[] | null
  tags?: Tag[] | null
  event_stores?: EventStore[] | null
}

class Promotions extends ApiResource<Promotion> {
  static readonly TYPE: PromotionType = 'promotions' as const

  async market(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<Market>,
    options?: ResourcesConfig,
  ): Promise<Market> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<Market>(
      { type: 'markets' },
      `promotions/${_promotionId}/market`,
      params,
      options,
    ) as unknown as Market
  }

  async promotion_rules(
    promotionId: string | Promotion,
    params?: QueryParamsList<PromotionRule>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<PromotionRule>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<PromotionRule>(
      { type: 'promotion_rules' },
      `promotions/${_promotionId}/promotion_rules`,
      params,
      options,
    ) as unknown as ListResponse<PromotionRule>
  }

  async order_amount_promotion_rule(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<OrderAmountPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<OrderAmountPromotionRule> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<OrderAmountPromotionRule>(
      { type: 'order_amount_promotion_rules' },
      `promotions/${_promotionId}/order_amount_promotion_rule`,
      params,
      options,
    ) as unknown as OrderAmountPromotionRule
  }

  async sku_list_promotion_rule(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<SkuListPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<SkuListPromotionRule> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<SkuListPromotionRule>(
      { type: 'sku_list_promotion_rules' },
      `promotions/${_promotionId}/sku_list_promotion_rule`,
      params,
      options,
    ) as unknown as SkuListPromotionRule
  }

  async coupon_codes_promotion_rule(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<CouponCodesPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CouponCodesPromotionRule> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<CouponCodesPromotionRule>(
      { type: 'coupon_codes_promotion_rules' },
      `promotions/${_promotionId}/coupon_codes_promotion_rule`,
      params,
      options,
    ) as unknown as CouponCodesPromotionRule
  }

  async custom_promotion_rule(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<CustomPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CustomPromotionRule> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<CustomPromotionRule>(
      { type: 'custom_promotion_rules' },
      `promotions/${_promotionId}/custom_promotion_rule`,
      params,
      options,
    ) as unknown as CustomPromotionRule
  }

  async sku_list(
    promotionId: string | Promotion,
    params?: QueryParamsRetrieve<SkuList>,
    options?: ResourcesConfig,
  ): Promise<SkuList> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<SkuList>(
      { type: 'sku_lists' },
      `promotions/${_promotionId}/sku_list`,
      params,
      options,
    ) as unknown as SkuList
  }

  async coupons(
    promotionId: string | Promotion,
    params?: QueryParamsList<Coupon>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Coupon>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<Coupon>(
      { type: 'coupons' },
      `promotions/${_promotionId}/coupons`,
      params,
      options,
    ) as unknown as ListResponse<Coupon>
  }

  async attachments(
    promotionId: string | Promotion,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `promotions/${_promotionId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async events(
    promotionId: string | Promotion,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `promotions/${_promotionId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async tags(
    promotionId: string | Promotion,
    params?: QueryParamsList<Tag>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Tag>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<Tag>(
      { type: 'tags' },
      `promotions/${_promotionId}/tags`,
      params,
      options,
    ) as unknown as ListResponse<Tag>
  }

  async event_stores(
    promotionId: string | Promotion,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _promotionId = (promotionId as Promotion).id || (promotionId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `promotions/${_promotionId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isPromotion(resource: any): resource is Promotion {
    return (
      !!resource.type &&
      (resource.type === Promotions.TYPE ||
        [
          'buy_x_pay_y_promotions',
          'external_promotions',
          'fixed_amount_promotions',
          'fixed_price_promotions',
          'flex_promotions',
          'free_gift_promotions',
          'free_shipping_promotions',
          'percentage_discount_promotions',
        ].includes(resource.type))
    )
  }

  relationship(id: string | ResourceId | null): PromotionRel {
    return super.relationshipOneToOne<PromotionRel>(id)
  }

  relationshipToMany(...ids: string[]): PromotionRel[] {
    return super.relationshipOneToMany<PromotionRel>(...ids)
  }

  type(): PromotionType {
    return Promotions.TYPE
  }
}

const instance = new Promotions()
export default instance

export type { Promotion, Promotions, PromotionType }
