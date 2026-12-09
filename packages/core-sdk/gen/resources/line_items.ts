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
import type { Attachment } from './attachments'
import type { Bundle, BundleType } from './bundles'
import type { BuyXPayYPromotion, BuyXPayYPromotionType } from './buy_x_pay_y_promotions'
import type { DiscountEngineItem, DiscountEngineItemType } from './discount_engine_items'
import type { EventStore } from './event_stores'
import type { Event } from './events'
import type { ExternalPromotion, ExternalPromotionType } from './external_promotions'
import type { FixedAmountPromotion, FixedAmountPromotionType } from './fixed_amount_promotions'
import type { FixedPricePromotion, FixedPricePromotionType } from './fixed_price_promotions'
import type { FlexPromotion, FlexPromotionType } from './flex_promotions'
import type { FreeGiftPromotion, FreeGiftPromotionType } from './free_gift_promotions'
import type { FreeShippingPromotion, FreeShippingPromotionType } from './free_shipping_promotions'
import type { GiftCard, GiftCardType } from './gift_cards'
import type { LineItemOption } from './line_item_options'
import type { Notification } from './notifications'
import type { Order, OrderType } from './orders'
import type { PaymentMethod, PaymentMethodType } from './payment_methods'
import type { PercentageDiscountPromotion, PercentageDiscountPromotionType } from './percentage_discount_promotions'
import type { ReturnLineItem } from './return_line_items'
import type { ShipmentLineItem } from './shipment_line_items'
import type { Shipment, ShipmentType } from './shipments'
import type { Sku, SkuType } from './skus'
import type { StockLineItem } from './stock_line_items'
import type { StockReservation } from './stock_reservations'
import type { StockTransfer } from './stock_transfers'
import type { Tag, TagType } from './tags'

type LineItemType = 'line_items'
type LineItemRel = ResourceRel & { type: LineItemType }
type OrderRel = ResourceRel & { type: OrderType }
type SkuRel = ResourceRel & { type: SkuType }
type BundleRel = ResourceRel & { type: BundleType }
type GiftCardRel = ResourceRel & { type: GiftCardType }
type ShipmentRel = ResourceRel & { type: ShipmentType }
type PaymentMethodRel = ResourceRel & { type: PaymentMethodType }
type AdjustmentRel = ResourceRel & { type: AdjustmentType }
type DiscountEngineItemRel = ResourceRel & { type: DiscountEngineItemType }
type PercentageDiscountPromotionRel = ResourceRel & { type: PercentageDiscountPromotionType }
type FreeShippingPromotionRel = ResourceRel & { type: FreeShippingPromotionType }
type BuyXPayYPromotionRel = ResourceRel & { type: BuyXPayYPromotionType }
type FreeGiftPromotionRel = ResourceRel & { type: FreeGiftPromotionType }
type FixedPricePromotionRel = ResourceRel & { type: FixedPricePromotionType }
type ExternalPromotionRel = ResourceRel & { type: ExternalPromotionType }
type FixedAmountPromotionRel = ResourceRel & { type: FixedAmountPromotionType }
type FlexPromotionRel = ResourceRel & { type: FlexPromotionType }
type TagRel = ResourceRel & { type: TagType }

export type LineItemSort = Pick<
  LineItem,
  | 'id'
  | 'currency_code'
  | 'unit_amount_cents'
  | 'compare_at_amount_cents'
  | 'options_amount_cents'
  | 'discount_cents'
  | 'total_amount_cents'
  | 'tax_amount_cents'
  | 'name'
  | 'item_type'
  | 'circuit_state'
  | 'circuit_failure_count'
> &
  ResourceSort
// export type LineItemFilter = Pick<LineItem, 'id' | 'sku_code' | 'quantity' | 'currency_code' | 'unit_amount_cents' | 'compare_at_amount_cents' | 'options_amount_cents' | 'discount_cents' | 'total_amount_cents' | 'tax_amount_cents' | 'name' | 'image_url' | 'item_type' | 'circuit_state' | 'circuit_failure_count'> & ResourceFilter

/**
 * The Line item object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/line_items endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/line_items/object
 */
interface LineItem extends Resource {
  readonly type: LineItemType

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
   * The line item quantity.
   * @example ```4```
   */
  quantity: number
  /**
   * When creating or updating a new line item, set this attribute to '1' if you want to inject the unit_amount_cents price from an external source. Any successive price computation will be done externally, until the attribute is reset to '0'.
   * @example ```true```
   */
  _external_price?: boolean | null
  /**
   * The international 3-letter currency code as defined by the ISO 4217 standard, automatically inherited from the order's market.
   * @example ```"EUR"```
   */
  currency_code?: string | null
  /**
   * The unit amount of the line item, in cents. Can be specified only via an integration application, or when the item is missing, otherwise is automatically computed by using one of the available methods. Cannot be passed by sales channels.
   * @example ```10000```
   */
  unit_amount_cents?: number | null
  /**
   * The unit amount of the line item, float. This can be useful to track the purchase on thrid party systems, e.g Google Analyitcs Enhanced Ecommerce.
   * @example ```100```
   */
  unit_amount_float?: number | null
  /**
   * The unit amount of the line item, formatted. This can be useful to display the amount with currency in you views.
   * @example ```"€100,00"```
   */
  formatted_unit_amount?: string | null
  /**
   * The compared price amount, in cents. Useful to display a percentage discount.
   * @example ```13000```
   */
  compare_at_amount_cents?: number | null
  /**
   * The compared price amount, float.
   * @example ```130```
   */
  compare_at_amount_float?: number | null
  /**
   * The compared price amount, formatted.
   * @example ```"€130,00"```
   */
  formatted_compare_at_amount?: string | null
  /**
   * The options amount of the line item, in cents. Cannot be passed by sales channels.
   * @example ```1000```
   */
  options_amount_cents?: number | null
  /**
   * The options amount of the line item, float.
   * @example ```10```
   */
  options_amount_float?: number | null
  /**
   * The options amount of the line item, formatted.
   * @example ```"€10,00"```
   */
  formatted_options_amount?: string | null
  /**
   * The discount applied to the line item, in cents. When you apply a discount to an order, this is automatically calculated basing on the line item total_amount_cents value.
   * @example ```-1000```
   */
  discount_cents?: number | null
  /**
   * The discount applied to the line item, float. When you apply a discount to an order, this is automatically calculated basing on the line item total_amount_cents value.
   * @example ```10```
   */
  discount_float?: number | null
  /**
   * The discount applied to the line item, fromatted. When you apply a discount to an order, this is automatically calculated basing on the line item total_amount_cents value.
   * @example ```"€10,00"```
   */
  formatted_discount?: string | null
  /**
   * Calculated as unit amount x quantity + options amount, in cents.
   * @example ```18800```
   */
  total_amount_cents?: number | null
  /**
   * Calculated as unit amount x quantity + options amount, float. This can be useful to track the purchase on thrid party systems, e.g Google Analyitcs Enhanced Ecommerce.
   * @example ```188```
   */
  total_amount_float: number
  /**
   * Calculated as unit amount x quantity + options amount, formatted. This can be useful to display the amount with currency in you views.
   * @example ```"€188,00"```
   */
  formatted_total_amount?: string | null
  /**
   * The collected tax amount, otherwise calculated as total amount cents - discount cent * tax rate, in cents.
   * @example ```1880```
   */
  tax_amount_cents?: number | null
  /**
   * The collected tax amount, otherwise calculated as total amount cents - discount cent * tax rate, float.
   * @example ```18.8```
   */
  tax_amount_float: number
  /**
   * The collected tax amount, otherwise calculated as total amount cents - discount cent * tax rate, formatted.
   * @example ```"€18,80"```
   */
  formatted_tax_amount?: string | null
  /**
   * The name of the line item. When blank, it gets populated with the name of the associated item (if present).
   * @example ```"Men's Black T-shirt with White Logo (XL)"```
   */
  name?: string | null
  /**
   * The image_url of the line item. When blank, it gets populated with the image_url of the associated item (if present, SKU only).
   * @example ```"https://img.yourdomain.com/skus/xYZkjABcde.png"```
   */
  image_url?: string | null
  /**
   * The discount breakdown for this line item (if calculated).
   * @example ```{"41":{"name":"10% ALL","cents":-900,"weight":0.416,"coupon_code":"XXXXXXXX"}}```
   */
  discount_breakdown?: Record<string, any> | null
  /**
   * The tax rate for this line item (if calculated).
   * @example ```0.22```
   */
  tax_rate?: number | null
  /**
   * The tax breakdown for this line item (if calculated).
   * @example ```{"id":"1234","city_amount":"0.0","state_amount":6.6,"city_tax_rate":0,"county_amount":2.78,"taxable_amount":139,"county_tax_rate":0.02,"tax_collectable":10.08,"special_tax_rate":0.005,"combined_tax_rate":0.0725,"city_taxable_amount":0,"state_sales_tax_rate":0.0475,"state_taxable_amount":139,"county_taxable_amount":139,"special_district_amount":0.7,"special_district_taxable_amount":139}```
   */
  tax_breakdown?: Record<string, any> | null
  /**
   * The type of the associated item. One of 'skus', 'bundles', 'gift_cards', 'shipments', 'payment_methods', 'adjustments', 'discount_engine_items', 'percentage_discount_promotions', 'free_shipping_promotions', 'buy_x_pay_y_promotions', 'free_gift_promotions', 'fixed_price_promotions', 'external_promotions', 'fixed_amount_promotions', or 'flex_promotions'.
   * @example ```"skus"```
   */
  item_type?:
    | 'skus'
    | 'bundles'
    | 'gift_cards'
    | 'shipments'
    | 'payment_methods'
    | 'adjustments'
    | 'discount_engine_items'
    | 'percentage_discount_promotions'
    | 'free_shipping_promotions'
    | 'buy_x_pay_y_promotions'
    | 'free_gift_promotions'
    | 'fixed_price_promotions'
    | 'external_promotions'
    | 'fixed_amount_promotions'
    | 'flex_promotions'
    | null
  /**
   * The frequency which generates a subscription. Must be supported by existing associated subscription_model.
   * @example ```"monthly"```
   */
  frequency?: string | null
  /**
   * The coupon code, if any, used to trigger this promotion line item. null for other line item types or if the promotion line item wasn't triggered by a coupon.
   * @example ```"SUMMERDISCOUNT"```
   */
  coupon_code?: string | null
  /**
   * The rule outcomes.
   * @example ```[]```
   */
  rule_outcomes?: Record<string, any> | null
  /**
   * The circuit breaker state, by default it is 'closed'. It can become 'open' once the number of consecutive failures overlaps the specified threshold, in such case no further calls to the failing callback are made.
   * @example ```"closed"```
   */
  circuit_state?: string | null
  /**
   * The number of consecutive failures recorded by the circuit breaker associated to this resource, will be reset on first successful call to callback.
   * @example ```5```
   */
  circuit_failure_count?: number | null

  order?: Order | null
  item?: LineItemItem | null
  sku?: Sku | null
  bundle?: Bundle | null
  adjustment?: Adjustment | null
  gift_card?: GiftCard | null
  shipment?: Shipment | null
  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  payment_method?: PaymentMethod | null
  line_item_options?: LineItemOption[] | null
  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  return_line_items?: ReturnLineItem[] | null
  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  shipment_line_items?: ShipmentLineItem[] | null
  stock_reservations?: StockReservation[] | null
  stock_line_items?: StockLineItem[] | null
  stock_transfers?: StockTransfer[] | null
  attachments?: Attachment[] | null
  notifications?: Notification[] | null
  events?: Event[] | null
  tags?: Tag[] | null
  event_stores?: EventStore[] | null
}

interface LineItemCreate extends ResourceCreate {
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
   * The line item quantity.
   * @example ```4```
   */
  quantity: number
  /**
   * When creating or updating a new line item, set this attribute to '1' if you want to inject the unit_amount_cents price from an external source. Any successive price computation will be done externally, until the attribute is reset to '0'.
   * @example ```true```
   */
  _external_price?: boolean | null
  /**
   * When creating a new line item, set this attribute to '1' if you want to update the line item quantity (if present) instead of creating a new line item for the same SKU.
   * @example ```true```
   */
  _update_quantity?: boolean | null
  /**
   * Send this attribute if you want to reserve the stock for the line item's SKUs quantity. Stock reservations expiration depends on the inventory model's cutoff. When used on update the existing active stock reservations are renewed. Cannot be passed by sales channels.
   * @example ```true```
   */
  _reserve_stock?: boolean | null
  /**
   * Send this attribute if you want to reset the quantity restocked by a return or by an order/shipment cancel. This will allow for multiple returns, albeit you need to adjust the stock manually. Cannot be passed by sales channels.
   * @example ```true```
   */
  _reset_restocked_quantity?: boolean | null
  /**
   * The unit amount of the line item, in cents. Can be specified only via an integration application, or when the item is missing, otherwise is automatically computed by using one of the available methods. Cannot be passed by sales channels.
   * @example ```10000```
   */
  unit_amount_cents?: number | null
  /**
   * The compared price amount, in cents. Useful to display a percentage discount.
   * @example ```13000```
   */
  compare_at_amount_cents?: number | null
  /**
   * The name of the line item. When blank, it gets populated with the name of the associated item (if present).
   * @example ```"Men's Black T-shirt with White Logo (XL)"```
   */
  name?: string | null
  /**
   * The image_url of the line item. When blank, it gets populated with the image_url of the associated item (if present, SKU only).
   * @example ```"https://img.yourdomain.com/skus/xYZkjABcde.png"```
   */
  image_url?: string | null
  /**
   * The type of the associated item. One of 'skus', 'bundles', 'gift_cards', 'shipments', 'payment_methods', 'adjustments', 'discount_engine_items', 'percentage_discount_promotions', 'free_shipping_promotions', 'buy_x_pay_y_promotions', 'free_gift_promotions', 'fixed_price_promotions', 'external_promotions', 'fixed_amount_promotions', or 'flex_promotions'.
   * @example ```"skus"```
   */
  item_type?:
    | 'skus'
    | 'bundles'
    | 'gift_cards'
    | 'shipments'
    | 'payment_methods'
    | 'adjustments'
    | 'discount_engine_items'
    | 'percentage_discount_promotions'
    | 'free_shipping_promotions'
    | 'buy_x_pay_y_promotions'
    | 'free_gift_promotions'
    | 'fixed_price_promotions'
    | 'external_promotions'
    | 'fixed_amount_promotions'
    | 'flex_promotions'
    | null
  /**
   * The frequency which generates a subscription. Must be supported by existing associated subscription_model.
   * @example ```"monthly"```
   */
  frequency?: string | null

  order: OrderRel
  item?:
    | SkuRel
    | BundleRel
    | GiftCardRel
    | ShipmentRel
    | PaymentMethodRel
    | AdjustmentRel
    | DiscountEngineItemRel
    | PercentageDiscountPromotionRel
    | FreeShippingPromotionRel
    | BuyXPayYPromotionRel
    | FreeGiftPromotionRel
    | FixedPricePromotionRel
    | ExternalPromotionRel
    | FixedAmountPromotionRel
    | FlexPromotionRel
    | null
  tags?: TagRel[] | null
}

interface LineItemUpdate extends ResourceUpdate {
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
   * The line item quantity.
   * @example ```4```
   */
  quantity?: number | null
  /**
   * When creating or updating a new line item, set this attribute to '1' if you want to inject the unit_amount_cents price from an external source. Any successive price computation will be done externally, until the attribute is reset to '0'.
   * @example ```true```
   */
  _external_price?: boolean | null
  /**
   * Send this attribute if you want to reserve the stock for the line item's SKUs quantity. Stock reservations expiration depends on the inventory model's cutoff. When used on update the existing active stock reservations are renewed. Cannot be passed by sales channels.
   * @example ```true```
   */
  _reserve_stock?: boolean | null
  /**
   * Send this attribute if you want to reset the quantity restocked by a return or by an order/shipment cancel. This will allow for multiple returns, albeit you need to adjust the stock manually. Cannot be passed by sales channels.
   * @example ```true```
   */
  _reset_restocked_quantity?: boolean | null
  /**
   * The unit amount of the line item, in cents. Can be specified only via an integration application, or when the item is missing, otherwise is automatically computed by using one of the available methods. Cannot be passed by sales channels.
   * @example ```10000```
   */
  unit_amount_cents?: number | null
  /**
   * The compared price amount, in cents. Useful to display a percentage discount.
   * @example ```13000```
   */
  compare_at_amount_cents?: number | null
  /**
   * The options amount of the line item, in cents. Cannot be passed by sales channels.
   * @example ```1000```
   */
  options_amount_cents?: number | null
  /**
   * The name of the line item. When blank, it gets populated with the name of the associated item (if present).
   * @example ```"Men's Black T-shirt with White Logo (XL)"```
   */
  name?: string | null
  /**
   * The image_url of the line item. When blank, it gets populated with the image_url of the associated item (if present, SKU only).
   * @example ```"https://img.yourdomain.com/skus/xYZkjABcde.png"```
   */
  image_url?: string | null
  /**
   * The frequency which generates a subscription. Must be supported by existing associated subscription_model.
   * @example ```"monthly"```
   */
  frequency?: string | null
  /**
   * Send this attribute if you want to reset the circuit breaker associated to this resource to 'closed' state and zero failures count. Cannot be passed by sales channels.
   * @example ```true```
   */
  _reset_circuit?: boolean | null
  /**
   * Comma separated list of tags to be added. Duplicates, invalid and non existing ones are discarded. Cannot be passed by sales channels.
   */
  _add_tags?: string | null
  /**
   * Comma separated list of tags to be removed. Duplicates, invalid and non existing ones are discarded. Cannot be passed by sales channels.
   */
  _remove_tags?: string | null

  tags?: TagRel[] | null
}

/** A resource that `LineItem.item` can hold. */
type LineItemItem =
  | Sku
  | Bundle
  | GiftCard
  | Shipment
  | PaymentMethod
  | Adjustment
  | DiscountEngineItem
  | PercentageDiscountPromotion
  | FreeShippingPromotion
  | BuyXPayYPromotion
  | FreeGiftPromotion
  | FixedPricePromotion
  | ExternalPromotion
  | FixedAmountPromotion
  | FlexPromotion

class LineItems extends ApiResource<LineItem> {
  static readonly TYPE: LineItemType = 'line_items' as const

  async create(
    resource: LineItemCreate,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.create<LineItemCreate, LineItem>({ ...resource, type: LineItems.TYPE }, params, options)
  }

  async update(
    resource: LineItemUpdate,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>({ ...resource, type: LineItems.TYPE }, params, options)
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: LineItems.TYPE } : id, options)
  }

  async order(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<Order>,
    options?: ResourcesConfig,
  ): Promise<Order> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Order>(
      { type: 'orders' },
      `line_items/${_lineItemId}/order`,
      params,
      options,
    ) as unknown as Order
  }

  async item(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieveByType<LineItemItem>,
    options?: ResourcesConfig,
  ): Promise<LineItemItem> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<LineItemItem>(
      { type: 'skus' },
      `line_items/${_lineItemId}/item`,
      params,
      options,
    ) as unknown as LineItemItem
  }

  async sku(lineItemId: string | LineItem, params?: QueryParamsRetrieve<Sku>, options?: ResourcesConfig): Promise<Sku> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Sku>(
      { type: 'skus' },
      `line_items/${_lineItemId}/sku`,
      params,
      options,
    ) as unknown as Sku
  }

  async bundle(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<Bundle>,
    options?: ResourcesConfig,
  ): Promise<Bundle> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Bundle>(
      { type: 'bundles' },
      `line_items/${_lineItemId}/bundle`,
      params,
      options,
    ) as unknown as Bundle
  }

  async adjustment(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<Adjustment>,
    options?: ResourcesConfig,
  ): Promise<Adjustment> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Adjustment>(
      { type: 'adjustments' },
      `line_items/${_lineItemId}/adjustment`,
      params,
      options,
    ) as unknown as Adjustment
  }

  async gift_card(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<GiftCard>,
    options?: ResourcesConfig,
  ): Promise<GiftCard> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<GiftCard>(
      { type: 'gift_cards' },
      `line_items/${_lineItemId}/gift_card`,
      params,
      options,
    ) as unknown as GiftCard
  }

  async shipment(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<Shipment>,
    options?: ResourcesConfig,
  ): Promise<Shipment> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Shipment>(
      { type: 'shipments' },
      `line_items/${_lineItemId}/shipment`,
      params,
      options,
    ) as unknown as Shipment
  }

  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  async payment_method(
    lineItemId: string | LineItem,
    params?: QueryParamsRetrieve<PaymentMethod>,
    options?: ResourcesConfig,
  ): Promise<PaymentMethod> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<PaymentMethod>(
      { type: 'payment_methods' },
      `line_items/${_lineItemId}/payment_method`,
      params,
      options,
    ) as unknown as PaymentMethod
  }

  async line_item_options(
    lineItemId: string | LineItem,
    params?: QueryParamsList<LineItemOption>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<LineItemOption>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<LineItemOption>(
      { type: 'line_item_options' },
      `line_items/${_lineItemId}/line_item_options`,
      params,
      options,
    ) as unknown as ListResponse<LineItemOption>
  }

  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  async return_line_items(
    lineItemId: string | LineItem,
    params?: QueryParamsList<ReturnLineItem>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<ReturnLineItem>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<ReturnLineItem>(
      { type: 'return_line_items' },
      `line_items/${_lineItemId}/return_line_items`,
      params,
      options,
    ) as unknown as ListResponse<ReturnLineItem>
  }

  /**
   * @deprecated Deprecated in API version 2026-05.
   */
  async shipment_line_items(
    lineItemId: string | LineItem,
    params?: QueryParamsList<ShipmentLineItem>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<ShipmentLineItem>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<ShipmentLineItem>(
      { type: 'shipment_line_items' },
      `line_items/${_lineItemId}/shipment_line_items`,
      params,
      options,
    ) as unknown as ListResponse<ShipmentLineItem>
  }

  async stock_reservations(
    lineItemId: string | LineItem,
    params?: QueryParamsList<StockReservation>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<StockReservation>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<StockReservation>(
      { type: 'stock_reservations' },
      `line_items/${_lineItemId}/stock_reservations`,
      params,
      options,
    ) as unknown as ListResponse<StockReservation>
  }

  async stock_line_items(
    lineItemId: string | LineItem,
    params?: QueryParamsList<StockLineItem>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<StockLineItem>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<StockLineItem>(
      { type: 'stock_line_items' },
      `line_items/${_lineItemId}/stock_line_items`,
      params,
      options,
    ) as unknown as ListResponse<StockLineItem>
  }

  async stock_transfers(
    lineItemId: string | LineItem,
    params?: QueryParamsList<StockTransfer>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<StockTransfer>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<StockTransfer>(
      { type: 'stock_transfers' },
      `line_items/${_lineItemId}/stock_transfers`,
      params,
      options,
    ) as unknown as ListResponse<StockTransfer>
  }

  async attachments(
    lineItemId: string | LineItem,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `line_items/${_lineItemId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async notifications(
    lineItemId: string | LineItem,
    params?: QueryParamsList<Notification>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Notification>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Notification>(
      { type: 'notifications' },
      `line_items/${_lineItemId}/notifications`,
      params,
      options,
    ) as unknown as ListResponse<Notification>
  }

  async events(
    lineItemId: string | LineItem,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `line_items/${_lineItemId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async tags(
    lineItemId: string | LineItem,
    params?: QueryParamsList<Tag>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Tag>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<Tag>(
      { type: 'tags' },
      `line_items/${_lineItemId}/tags`,
      params,
      options,
    ) as unknown as ListResponse<Tag>
  }

  async event_stores(
    lineItemId: string | LineItem,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _lineItemId = (lineItemId as LineItem).id || (lineItemId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `line_items/${_lineItemId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async _external_price(
    id: string | LineItem,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _external_price: true },
      params,
      options,
    )
  }

  async _reserve_stock(
    id: string | LineItem,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _reserve_stock: true },
      params,
      options,
    )
  }

  async _reset_restocked_quantity(
    id: string | LineItem,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _reset_restocked_quantity: true },
      params,
      options,
    )
  }

  async _reset_circuit(
    id: string | LineItem,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _reset_circuit: true },
      params,
      options,
    )
  }

  async _add_tags(
    id: string | LineItem,
    triggerValue: string,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _add_tags: triggerValue },
      params,
      options,
    )
  }

  async _remove_tags(
    id: string | LineItem,
    triggerValue: string,
    params?: QueryParamsRetrieve<LineItem>,
    options?: ResourcesConfig,
  ): Promise<LineItem> {
    return this.resources.update<LineItemUpdate, LineItem>(
      { id: typeof id === 'string' ? id : id.id, type: LineItems.TYPE, _remove_tags: triggerValue },
      params,
      options,
    )
  }

  isLineItem(resource: any): resource is LineItem {
    return resource.type && resource.type === LineItems.TYPE
  }

  relationship(id: string | ResourceId | null): LineItemRel {
    return super.relationshipOneToOne<LineItemRel>(id)
  }

  relationshipToMany(...ids: string[]): LineItemRel[] {
    return super.relationshipOneToMany<LineItemRel>(...ids)
  }

  type(): LineItemType {
    return LineItems.TYPE
  }
}

const instance = new LineItems()
export default instance

export type { LineItem, LineItemCreate, LineItemItem, LineItems, LineItemType, LineItemUpdate }
