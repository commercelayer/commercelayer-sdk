import type { QueryParamsRetrieve } from '@runtime/query'
import type {
  Resource,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'

import type { Subscription } from './subscriptions'

type InvoiceType = 'invoices'
type InvoiceRel = ResourceRel & { type: InvoiceType }

export type InvoiceSort = Pick<
  Invoice,
  'id' | 'number' | 'total_amount_cents' | 'date' | 'due_date' | 'period_start' | 'period_end' | 'paid_at'
> &
  ResourceSort
// export type InvoiceFilter = Pick<Invoice, 'id' | 'number' | 'kind' | 'status' | 'currency_code' | 'date' | 'due_date' | 'period_start' | 'period_end' | 'collection_method' | 'paid_at'> & ResourceFilter

/**
 * The Invoice object is returned as part of the response body of each successful list or retrieve API call to the /api/invoices endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/invoices/object
 */
interface Invoice extends Resource {
  readonly type: InvoiceType

  /**
   * The number of the invoice.
   * @example ```"INC-2027-000123"```
   */
  number?: string | null
  /**
   * What the invoice is for. One of `upgrade` (the first one of a subscription), `period` (a renewal) or `credit_note`.
   * @example ```"period"```
   */
  kind?: string | null
  /**
   * The status of the invoice. One of `open` or `paid`.
   * @example ```"paid"```
   */
  status?: string | null
  /**
   * The currency of the invoice.
   * @example ```"USD"```
   */
  currency_code?: string | null
  /**
   * The sum of the lines, before tax, in cents.
   * @example ```2900```
   */
  subtotal_amount_cents?: number | null
  /**
   * The tax, in cents.
   */
  tax_amount_cents?: number | null
  /**
   * The tax as a percentage of the subtotal.
   */
  tax_rate?: number | null
  /**
   * The total, tax included, in cents.
   * @example ```2900```
   */
  total_amount_cents?: number | null
  /**
   * What was paid, in cents.
   * @example ```2900```
   */
  amount_paid_cents?: number | null
  /**
   * What is still to be paid, in cents.
   */
  amount_remaining_cents?: number | null
  /**
   * The lines of the invoice - the platform fee, the extra blocks, the additions of the last period and its orders.
   */
  line_items?: Array<Record<string, any>> | null
  /**
   * The date the invoice was issued.
   * @example ```"2027-02-28T15:00:00.000Z"```
   */
  date?: string | null
  /**
   * The date the invoice is due.
   * @example ```"2027-02-28T15:00:00.000Z"```
   */
  due_date?: string | null
  /**
   * The start of the billing period the invoice opens.
   * @example ```"2027-02-28T15:00:00.000Z"```
   */
  period_start?: string | null
  /**
   * The end of the billing period the invoice opens.
   * @example ```"2027-03-31T15:00:00.000Z"```
   */
  period_end?: string | null
  /**
   * How the invoice is paid. One of `charge_automatically` (the card) or `send_invoice` (bank transfer).
   * @example ```"charge_automatically"```
   */
  collection_method?: string | null
  /**
   * The date the invoice was paid.
   * @example ```"2027-02-28T15:00:05.000Z"```
   */
  paid_at?: string | null
  /**
   * How the invoice was paid.
   * @example ```"card"```
   */
  paid_via?: string | null
  /**
   * How many times the card was charged for the invoice.
   * @example ```1```
   */
  payment_attempts?: number | null
  /**
   * Why the last charge was refused.
   * @example ```"Your card was declined."```
   */
  last_payment_error?: string | null
  /**
   * Who is invoiced, as it was when the invoice was issued.
   */
  customer_details?: Record<string, any> | null
  /**
   * The company that issued the invoice, as it was when the invoice was issued.
   */
  issuer_details?: Record<string, any> | null

  subscription?: Subscription | null
}

class Invoices extends ApiResource<Invoice> {
  static readonly TYPE: InvoiceType = 'invoices' as const

  async subscription(
    invoiceId: string | Invoice,
    params?: QueryParamsRetrieve<Subscription>,
    options?: ResourcesConfig,
  ): Promise<Subscription> {
    const _invoiceId = (invoiceId as Invoice).id || (invoiceId as string)
    return this.resources.fetch<Subscription>(
      { type: 'subscriptions' },
      `invoices/${_invoiceId}/subscription`,
      params,
      options,
    ) as unknown as Subscription
  }

  isInvoice(resource: any): resource is Invoice {
    return resource.type && resource.type === Invoices.TYPE
  }

  relationship(id: string | ResourceId | null): InvoiceRel {
    return super.relationshipOneToOne<InvoiceRel>(id)
  }

  relationshipToMany(...ids: string[]): InvoiceRel[] {
    return super.relationshipOneToMany<InvoiceRel>(...ids)
  }

  type(): InvoiceType {
    return Invoices.TYPE
  }
}

const instance = new Invoices()
export default instance

export type { Invoice, Invoices, InvoiceType }
