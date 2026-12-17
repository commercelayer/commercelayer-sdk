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
import type { Attachment } from './attachments'
import type { EventStore } from './event_stores'
import type { Event } from './events'
import type { Order, OrderType } from './orders'
import type { PaymentAuthorization } from './payment_authorizations'
import type { PaymentCapture } from './payment_captures'
import type { PaymentRefund } from './payment_refunds'
import type { PaymentSetting, PaymentSettingType } from './payment_settings'
import type { PaymentTransaction } from './payment_transactions'
import type { PaymentVoid } from './payment_voids'
import type { PaymentWallet, PaymentWalletType } from './payment_wallets'

type PaymentSessionType = 'payment_sessions'
type PaymentSessionRel = ResourceRel & { type: PaymentSessionType }
type OrderRel = ResourceRel & { type: OrderType }
type PaymentSettingRel = ResourceRel & { type: PaymentSettingType }
type PaymentWalletRel = ResourceRel & { type: PaymentWalletType }

export type PaymentSessionSort = Pick<
  PaymentSession,
  'id' | 'status' | 'amount_cents' | 'currency_code' | 'gift_card_code' | 'expires_at' | 'balance_exceeded_at'
> &
  ResourceSort
// export type PaymentSessionFilter = Pick<PaymentSession, 'id' | 'status' | 'amount_cents' | 'currency_code' | 'gift_card_code' | 'token' | 'vaulting' | 'expires_at' | 'balance_exceeded_at'> & ResourceFilter

/**
 * The Payment session object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/payment_sessions endpoint.
 * @since 2026-05
 *
 * @link https://docs.commercelayer.io/core-api-reference/2026-05/payment_sessions/object
 */
interface PaymentSession extends Resource {
  readonly type: PaymentSessionType

  /**
   * The payment session status. One of 'unpaid' (default), 'authorized', 'voided', 'invalidated', 'paid', 'partially_paid', 'refunded', or 'partially_refunded'.
   * @example ```"unpaid"```
   */
  status:
    | 'unpaid'
    | 'authorized'
    | 'voided'
    | 'invalidated'
    | 'paid'
    | 'partially_paid'
    | 'refunded'
    | 'partially_refunded'
  /**
   * The payment session amount cents to collect, not updatable once the session is created.
   * @example ```1000```
   */
  amount_cents?: number | null
  /**
   * The payment session amount, float.
   * @example ```10```
   */
  amount_float?: number | null
  /**
   * The payment session amount, formatted.
   * @example ```"€10,00"```
   */
  formatted_amount?: string | null
  /**
   * The payment session amount cents still to be captured.
   * @example ```1000```
   */
  capture_balance_cents?: number | null
  /**
   * The payment session capture balance, float.
   * @example ```10```
   */
  capture_balance_float?: number | null
  /**
   * The payment session capture balance, formatted.
   * @example ```"€10,00"```
   */
  formatted_capture_balance?: string | null
  /**
   * The payment session amount cents still to be refunded.
   * @example ```1000```
   */
  refund_balance_cents?: number | null
  /**
   * The payment session refund balance, float.
   * @example ```10```
   */
  refund_balance_float?: number | null
  /**
   * The payment session refund balance, formatted.
   * @example ```"€10,00"```
   */
  formatted_refund_balance?: string | null
  /**
   * The currency code for transactions.
   * @example ```"USD"```
   */
  currency_code?: string | null
  /**
   * The gift card code to be used in conjunction with a payment setting gift card.
   * @example ```"cc92c23e-967e-48b2-a323-59add603301f"```
   */
  gift_card_code?: string | null
  /**
   * The unique token identifying the payment session. Can be specified for some payment gateway. Cannot be passed by sales channels.
   * @example ```"my-order-ref-123"```
   */
  token?: string | null
  /**
   * Options to use for the payment session, the passed values will be used to communicate with the payment gateway. Cannot be passed by sales channels.
   * @example ```{"statement_descriptor":"MY SHOP"}```
   */
  options?: Record<string, any> | null
  /**
   * Indicates that the payment instrument used for this session must be stored for future payments. Supported by Adyen, Braintree, Checkout.com, PayPal, Stripe and external gateways with a token URL.
   * @example ```true```
   */
  vaulting?: boolean | null
  /**
   * The data collected by the client mandatory to complete the payment process.
   * @example ```{}```
   */
  client_data?: Record<string, any> | null
  /**
   * The data of the request sent to the payment gateway.
   * @example ```{}```
   */
  request_data?: Record<string, any> | null
  /**
   * The payment gateway response data, used by client.
   * @example ```{}```
   */
  response_data?: Record<string, any> | null
  /**
   * The data of the request sent to fetch extra information for the payment.
   * @example ```{}```
   */
  additional_request_data?: Record<string, any> | null
  /**
   * The response containing the extra information for the payment.
   * @example ```{}```
   */
  additional_response_data?: Record<string, any> | null
  /**
   * Information about the payment instrument used in this session.
   * @example ```{"issuer":"cl bank","card_type":"visa"}```
   */
  payment_instrument?: Record<string, any> | null
  /**
   * Time after which this payment session can no longer be authorized; captures, voids and refunds of an existing authorization are still allowed. Set automatically from the payment setting's own expiration window when not provided, and left blank only by the settings that have no gateway behind them.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  expires_at?: string | null
  /**
   * Time at which this payment session's authorization was detected to have exceeded the order's remaining balance, if it ever did.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  balance_exceeded_at?: string | null

  order?: Order | null
  payment_setting?: PaymentSetting | null
  payment_wallet?: PaymentWallet | null
  payment_transactions?: PaymentTransaction[] | null
  payment_authorization?: PaymentAuthorization | null
  payment_void?: PaymentVoid | null
  payment_captures?: PaymentCapture[] | null
  payment_refunds?: PaymentRefund[] | null
  attachments?: Attachment[] | null
  events?: Event[] | null
  event_stores?: EventStore[] | null
}

interface PaymentSessionCreate extends ResourceCreate {
  /**
   * The payment session amount cents to collect, not updatable once the session is created.
   * @example ```1000```
   */
  amount_cents?: number | null
  /**
   * The currency code for transactions.
   * @example ```"USD"```
   */
  currency_code?: string | null
  /**
   * The gift card code to be used in conjunction with a payment setting gift card.
   * @example ```"cc92c23e-967e-48b2-a323-59add603301f"```
   */
  gift_card_code?: string | null
  /**
   * The unique token identifying the payment session. Can be specified for some payment gateway. Cannot be passed by sales channels.
   * @example ```"my-order-ref-123"```
   */
  token?: string | null
  /**
   * Options to use for the payment session, the passed values will be used to communicate with the payment gateway. Cannot be passed by sales channels.
   * @example ```{"statement_descriptor":"MY SHOP"}```
   */
  options?: Record<string, any> | null
  /**
   * Indicates that the payment instrument used for this session must be stored for future payments. Supported by Adyen, Braintree, Checkout.com, PayPal, Stripe and external gateways with a token URL.
   * @example ```true```
   */
  vaulting?: boolean | null
  /**
   * The data collected by the client mandatory to complete the payment process.
   * @example ```{}```
   */
  client_data?: Record<string, any> | null
  /**
   * Send this attribute if you want to force a specific supported internal payload version for this request, overriding the payment setting's configured default. Only usable when the payment setting is internal_versionable.
   * @example ```"V72"```
   */
  _internal_version?: string | null
  /**
   * Time after which this payment session can no longer be authorized; captures, voids and refunds of an existing authorization are still allowed. Set automatically from the payment setting's own expiration window when not provided, and left blank only by the settings that have no gateway behind them.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  expires_at?: string | null

  order?: OrderRel | null
  payment_setting: PaymentSettingRel
  payment_wallet?: PaymentWalletRel | null
}

interface PaymentSessionUpdate extends ResourceUpdate {
  /**
   * The data collected by the client mandatory to complete the payment process.
   * @example ```{}```
   */
  client_data?: Record<string, any> | null
  /**
   * Send this attribute if you want to request additional data for the payment.
   * @example ```true```
   */
  _additional_data?: boolean | null
  /**
   * Send this attribute if you want to update the payment session with fresh data from the payment gateway.
   * @example ```true```
   */
  _refresh?: boolean | null
  /**
   * Time after which this payment session can no longer be authorized; captures, voids and refunds of an existing authorization are still allowed. Set automatically from the payment setting's own expiration window when not provided, and left blank only by the settings that have no gateway behind them.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  expires_at?: string | null

  payment_wallet?: PaymentWalletRel | null
}

/** @since 2026-05 */
class PaymentSessions extends ApiResource<PaymentSession> {
  static readonly TYPE: PaymentSessionType = 'payment_sessions' as const

  async create(
    resource: PaymentSessionCreate,
    params?: QueryParamsRetrieve<PaymentSession>,
    options?: ResourcesConfig,
  ): Promise<PaymentSession> {
    return this.resources.create<PaymentSessionCreate, PaymentSession>(
      { ...resource, type: PaymentSessions.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: PaymentSessionUpdate,
    params?: QueryParamsRetrieve<PaymentSession>,
    options?: ResourcesConfig,
  ): Promise<PaymentSession> {
    return this.resources.update<PaymentSessionUpdate, PaymentSession>(
      { ...resource, type: PaymentSessions.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: PaymentSessions.TYPE } : id, options)
  }

  async order(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsRetrieve<Order>,
    options?: ResourcesConfig,
  ): Promise<Order> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<Order>(
      { type: 'orders' },
      `payment_sessions/${_paymentSessionId}/order`,
      params,
      options,
    ) as unknown as Order
  }

  async payment_setting(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentSetting>,
    options?: ResourcesConfig,
  ): Promise<PaymentSetting> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentSetting>(
      { type: 'payment_settings' },
      `payment_sessions/${_paymentSessionId}/payment_setting`,
      params,
      options,
    ) as unknown as PaymentSetting
  }

  async payment_wallet(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentWallet>,
    options?: ResourcesConfig,
  ): Promise<PaymentWallet> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentWallet>(
      { type: 'payment_wallets' },
      `payment_sessions/${_paymentSessionId}/payment_wallet`,
      params,
      options,
    ) as unknown as PaymentWallet
  }

  async payment_transactions(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<PaymentTransaction>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<PaymentTransaction>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentTransaction>(
      { type: 'payment_transactions' },
      `payment_sessions/${_paymentSessionId}/payment_transactions`,
      params,
      options,
    ) as unknown as ListResponse<PaymentTransaction>
  }

  async payment_authorization(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentAuthorization>,
    options?: ResourcesConfig,
  ): Promise<PaymentAuthorization> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentAuthorization>(
      { type: 'payment_authorizations' },
      `payment_sessions/${_paymentSessionId}/payment_authorization`,
      params,
      options,
    ) as unknown as PaymentAuthorization
  }

  async payment_void(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentVoid>,
    options?: ResourcesConfig,
  ): Promise<PaymentVoid> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentVoid>(
      { type: 'payment_voids' },
      `payment_sessions/${_paymentSessionId}/payment_void`,
      params,
      options,
    ) as unknown as PaymentVoid
  }

  async payment_captures(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<PaymentCapture>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<PaymentCapture>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentCapture>(
      { type: 'payment_captures' },
      `payment_sessions/${_paymentSessionId}/payment_captures`,
      params,
      options,
    ) as unknown as ListResponse<PaymentCapture>
  }

  async payment_refunds(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<PaymentRefund>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<PaymentRefund>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<PaymentRefund>(
      { type: 'payment_refunds' },
      `payment_sessions/${_paymentSessionId}/payment_refunds`,
      params,
      options,
    ) as unknown as ListResponse<PaymentRefund>
  }

  async attachments(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `payment_sessions/${_paymentSessionId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async events(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `payment_sessions/${_paymentSessionId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async event_stores(
    paymentSessionId: string | PaymentSession,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _paymentSessionId = (paymentSessionId as PaymentSession).id || (paymentSessionId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `payment_sessions/${_paymentSessionId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async _additional_data(
    id: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentSession>,
    options?: ResourcesConfig,
  ): Promise<PaymentSession> {
    return this.resources.update<PaymentSessionUpdate, PaymentSession>(
      { id: typeof id === 'string' ? id : id.id, type: PaymentSessions.TYPE, _additional_data: true },
      params,
      options,
    )
  }

  async _refresh(
    id: string | PaymentSession,
    params?: QueryParamsRetrieve<PaymentSession>,
    options?: ResourcesConfig,
  ): Promise<PaymentSession> {
    return this.resources.update<PaymentSessionUpdate, PaymentSession>(
      { id: typeof id === 'string' ? id : id.id, type: PaymentSessions.TYPE, _refresh: true },
      params,
      options,
    )
  }

  isPaymentSession(resource: any): resource is PaymentSession {
    return resource.type && resource.type === PaymentSessions.TYPE
  }

  relationship(id: string | ResourceId | null): PaymentSessionRel {
    return super.relationshipOneToOne<PaymentSessionRel>(id)
  }

  relationshipToMany(...ids: string[]): PaymentSessionRel[] {
    return super.relationshipOneToMany<PaymentSessionRel>(...ids)
  }

  type(): PaymentSessionType {
    return PaymentSessions.TYPE
  }
}

const instance = new PaymentSessions()
export default instance

export type { PaymentSession, PaymentSessionCreate, PaymentSessions, PaymentSessionType, PaymentSessionUpdate }
