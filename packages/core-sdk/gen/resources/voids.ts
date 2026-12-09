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
import type { Authorization } from './authorizations'
import type { AxervePayment } from './axerve_payments'
import type { BraintreePayment } from './braintree_payments'
import type { CheckoutComPayment } from './checkout_com_payments'
import type { EventStore } from './event_stores'
import type { Event } from './events'
import type { ExternalPayment } from './external_payments'
import type { KlarnaPayment } from './klarna_payments'
import type { Order } from './orders'
import type { PaypalPayment } from './paypal_payments'
import type { SatispayPayment } from './satispay_payments'
import type { StripePayment } from './stripe_payments'
import type { WireTransfer } from './wire_transfers'

type VoidType = 'voids'
type VoidRel = ResourceRel & { type: VoidType }

export type VoidSort = Pick<Void, 'id' | 'number' | 'amount_cents'> & ResourceSort
// export type VoidFilter = Pick<Void, 'id' | 'number' | 'currency_code' | 'amount_cents' | 'succeeded' | 'message' | 'error_code' | 'error_detail' | 'token' | 'gateway_transaction_id'> & ResourceFilter

/**
 * The Void object is returned as part of the response body of each successful list, retrieve or update API call to the /api/voids endpoint.
 *
 * @deprecated Deprecated in API version 2026-05.
 * @link https://docs.commercelayer.io/core-api-reference/voids/object
 */
interface Void extends Resource {
  readonly type: VoidType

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
  payment_source?: VoidPaymentSource | null
  attachments?: Attachment[] | null
  events?: Event[] | null
  event_stores?: EventStore[] | null
  reference_authorization?: Authorization | null
}

interface VoidUpdate extends ResourceUpdate {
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

/** A resource that `Void.payment_source` can hold. */
type VoidPaymentSource =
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
class Voids extends ApiResource<Void> {
  static readonly TYPE: VoidType = 'voids' as const

  async update(resource: VoidUpdate, params?: QueryParamsRetrieve<Void>, options?: ResourcesConfig): Promise<Void> {
    return this.resources.update<VoidUpdate, Void>({ ...resource, type: Voids.TYPE }, params, options)
  }

  async order(voidId: string | Void, params?: QueryParamsRetrieve<Order>, options?: ResourcesConfig): Promise<Order> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<Order>(
      { type: 'orders' },
      `voids/${_voidId}/order`,
      params,
      options,
    ) as unknown as Order
  }

  async payment_source(
    voidId: string | Void,
    params?: QueryParamsRetrieveByType<VoidPaymentSource>,
    options?: ResourcesConfig,
  ): Promise<VoidPaymentSource> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<VoidPaymentSource>(
      { type: 'adyen_payments' },
      `voids/${_voidId}/payment_source`,
      params,
      options,
    ) as unknown as VoidPaymentSource
  }

  async attachments(
    voidId: string | Void,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `voids/${_voidId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async events(
    voidId: string | Void,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `voids/${_voidId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async event_stores(
    voidId: string | Void,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `voids/${_voidId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async reference_authorization(
    voidId: string | Void,
    params?: QueryParamsRetrieve<Authorization>,
    options?: ResourcesConfig,
  ): Promise<Authorization> {
    const _voidId = (voidId as Void).id || (voidId as string)
    return this.resources.fetch<Authorization>(
      { type: 'authorizations' },
      `voids/${_voidId}/reference_authorization`,
      params,
      options,
    ) as unknown as Authorization
  }

  async _forward(id: string | Void, params?: QueryParamsRetrieve<Void>, options?: ResourcesConfig): Promise<Void> {
    return this.resources.update<VoidUpdate, Void>(
      { id: typeof id === 'string' ? id : id.id, type: Voids.TYPE, _forward: true },
      params,
      options,
    )
  }

  isVoid(resource: any): resource is Void {
    return resource.type && resource.type === Voids.TYPE
  }

  relationship(id: string | ResourceId | null): VoidRel {
    return super.relationshipOneToOne<VoidRel>(id)
  }

  relationshipToMany(...ids: string[]): VoidRel[] {
    return super.relationshipOneToMany<VoidRel>(...ids)
  }

  type(): VoidType {
    return Voids.TYPE
  }
}

const instance = new Voids()
export default instance

export type { Void, VoidPaymentSource, Voids, VoidType, VoidUpdate }
