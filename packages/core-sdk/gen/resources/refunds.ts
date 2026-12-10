import type { QueryParamsList, QueryParamsRetrieve, QueryParamsRetrieveByType } from '@runtime/query'
import type {
  ListResponse,
  Resource,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
  ResourceUpdate,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'
import type { AdyenPayment } from './adyen_payments'
import type { Attachment } from './attachments'
import type { AxervePayment } from './axerve_payments'
import type { BraintreePayment } from './braintree_payments'
import type { Capture } from './captures'
import type { CheckoutComPayment } from './checkout_com_payments'
import type { EventStore } from './event_stores'
import type { Event } from './events'
import type { ExternalPayment } from './external_payments'
import type { KlarnaPayment } from './klarna_payments'
import type { Order } from './orders'
import type { PaypalPayment } from './paypal_payments'
import type { Return } from './returns'
import type { SatispayPayment } from './satispay_payments'
import type { StripePayment } from './stripe_payments'
import type { WireTransfer } from './wire_transfers'

type RefundType = 'refunds'
type RefundRel = ResourceRel & { type: RefundType }

export type RefundSort = Pick<Refund, 'id' | 'number' | 'amount_cents'> & ResourceSort
// export type RefundFilter = Pick<Refund, 'id' | 'number' | 'currency_code' | 'amount_cents' | 'succeeded' | 'message' | 'error_code' | 'error_detail' | 'token' | 'gateway_transaction_id'> & ResourceFilter

/**
 * The Refund object is returned as part of the response body of each successful list, retrieve or update API call to the /api/refunds endpoint.
 *
 * @deprecated Deprecated in API version 2026-05.
 * @link https://docs.commercelayer.io/core-api-reference/refunds/object
 */
interface Refund extends Resource {
  readonly type: RefundType

  /**
   * The transaction number, auto generated.
   * @example ```"42/T/001"```
   */
  number: string
  /**
   * Information about the payment method used in the transaction.
   * @example ```"credit card"```
   */
  payment_method_type?: string | null
  /**
   * The international 3-letter currency code as defined by the ISO 4217 standard, inherited from the associated order.
   * @example ```"EUR"```
   */
  currency_code: string
  /**
   * The transaction amount, in cents.
   * @example ```1500```
   */
  amount_cents: number
  /**
   * The transaction amount, float.
   * @example ```15```
   */
  amount_float: number
  /**
   * The transaction amount, formatted.
   * @example ```"€15,00"```
   */
  formatted_amount: string
  /**
   * Indicates if the transaction is successful.
   */
  succeeded: boolean
  /**
   * The message returned by the payment gateway.
   * @example ```"Accepted"```
   */
  message?: string | null
  /**
   * The error code, if any, returned by the payment gateway.
   * @example ```"00001"```
   */
  error_code?: string | null
  /**
   * The error detail, if any, returned by the payment gateway.
   * @example ```"Already settled"```
   */
  error_detail?: string | null
  /**
   * The token identifying the transaction, returned by the payment gateway.
   * @example ```"xxxx-yyyy-zzzz"```
   */
  token?: string | null
  /**
   * The ID identifying the transaction, returned by the payment gateway.
   * @example ```"xxxx-yyyy-zzzz"```
   */
  gateway_transaction_id?: string | null
  /**
   * The additional data returned by the payment gateway, if any.
   * @example ```{"foo":"bar"}```
   */
  additional_data?: Record<string, any> | null

  order?: Order | null
  payment_source?: RefundPaymentSource | null
  attachments?: Attachment[] | null
  events?: Event[] | null
  event_stores?: EventStore[] | null
  reference_capture?: Capture | null
  return?: Return | null
}

interface RefundUpdate extends ResourceUpdate {
  /**
   * Indicates if the transaction is successful.
   */
  succeeded?: boolean | null
  /**
   * Send this attribute if you want to forward a stuck transaction to succeeded and update associated order states accordingly.
   * @example ```true```
   */
  _forward?: boolean | null
}

/** A resource that `Refund.payment_source` can hold. */
type RefundPaymentSource =
  | AdyenPayment
  | AxervePayment
  | BraintreePayment
  | CheckoutComPayment
  | ExternalPayment
  | KlarnaPayment
  | PaypalPayment
  | SatispayPayment
  | StripePayment
  | WireTransfer

/** @deprecated Deprecated in API version 2026-05. */
class Refunds extends ApiResource<Refund> {
  static readonly TYPE: RefundType = 'refunds' as const

  async update(
    resource: RefundUpdate,
    params?: QueryParamsRetrieve<Refund>,
    options?: ResourcesConfig,
  ): Promise<Refund> {
    return this.resources.update<RefundUpdate, Refund>({ ...resource, type: Refunds.TYPE }, params, options)
  }

  async order(
    refundId: string | Refund,
    params?: QueryParamsRetrieve<Order>,
    options?: ResourcesConfig,
  ): Promise<Order> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<Order>(
      { type: 'orders' },
      `refunds/${_refundId}/order`,
      params,
      options,
    ) as unknown as Order
  }

  async payment_source(
    refundId: string | Refund,
    params?: QueryParamsRetrieveByType<RefundPaymentSource>,
    options?: ResourcesConfig,
  ): Promise<RefundPaymentSource> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<RefundPaymentSource>(
      { type: 'adyen_payments' },
      `refunds/${_refundId}/payment_source`,
      params,
      options,
    ) as unknown as RefundPaymentSource
  }

  async attachments(
    refundId: string | Refund,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `refunds/${_refundId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async events(
    refundId: string | Refund,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `refunds/${_refundId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async event_stores(
    refundId: string | Refund,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `refunds/${_refundId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async reference_capture(
    refundId: string | Refund,
    params?: QueryParamsRetrieve<Capture>,
    options?: ResourcesConfig,
  ): Promise<Capture> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<Capture>(
      { type: 'captures' },
      `refunds/${_refundId}/reference_capture`,
      params,
      options,
    ) as unknown as Capture
  }

  async return(
    refundId: string | Refund,
    params?: QueryParamsRetrieve<Return>,
    options?: ResourcesConfig,
  ): Promise<Return> {
    const _refundId = (refundId as Refund).id || (refundId as string)
    return this.resources.fetch<Return>(
      { type: 'returns' },
      `refunds/${_refundId}/return`,
      params,
      options,
    ) as unknown as Return
  }

  async _forward(
    id: string | Refund,
    params?: QueryParamsRetrieve<Refund>,
    options?: ResourcesConfig,
  ): Promise<Refund> {
    return this.resources.update<RefundUpdate, Refund>(
      { id: typeof id === 'string' ? id : id.id, type: Refunds.TYPE, _forward: true },
      params,
      options,
    )
  }

  isRefund(resource: any): resource is Refund {
    return resource.type && resource.type === Refunds.TYPE
  }

  relationship(id: string | ResourceId | null): RefundRel {
    return super.relationshipOneToOne<RefundRel>(id)
  }

  relationshipToMany(...ids: string[]): RefundRel[] {
    return super.relationshipOneToMany<RefundRel>(...ids)
  }

  type(): RefundType {
    return Refunds.TYPE
  }
}

const instance = new Refunds()
export default instance

export type { Refund, RefundPaymentSource, Refunds, RefundType, RefundUpdate }
