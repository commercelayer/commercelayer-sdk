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
import type { Market } from './markets'

type VertexAccountType = 'vertex_accounts'
type VertexAccountRel = ResourceRel & { type: VertexAccountType }

export type VertexAccountSort = Pick<VertexAccount, 'id' | 'name' | 'client_id'> & ResourceSort
// export type VertexAccountFilter = Pick<VertexAccount, 'id' | 'name'> & ResourceFilter

/**
 * The Vertex account object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/vertex_accounts endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/vertex_accounts/object
 */
interface VertexAccount extends Resource {
  readonly type: VertexAccountType

  /**
   * The tax calculator's internal name.
   * @example ```"Personal tax calculator"```
   */
  name: string
  /**
   * The Vertex account kind. One of 'cloud' (default), 'on_demand', or 'on_premise'.
   * @example ```"cloud"```
   */
  kind?: 'cloud' | 'on_demand' | 'on_premise' | null
  /**
   * The Vertex API baseurl, optional for 'cloud' kind.
   * @example ```"yourbaseurl"```
   */
  baseurl?: string | null
  /**
   * The OAuth audience sent with the token request. Defaults to 'verx://migration-api' for 'cloud' kind unless set explicitly.
   * @example ```"verx://xyz"```
   */
  audience?: string | null
  /**
   * The Vertex company code (top-level taxpayer), sent as the seller company on tax calculations and invoices. Max 40 characters.
   * @example ```"MYCOMPANY"```
   */
  company_code?: string | null
  /**
   * The Vertex account client ID.
   * @example ```"xxx-yyy-zzz"```
   */
  client_id: string
  /**
   * The API endpoint as computed by specified kind and baseurl.
   * @example ```"https://my_baseurl.ondemand.vertexinc.com"```
   */
  api_endpoint?: string | null
  /**
   * Indicates if the transaction will be recorded and visible on the Vertex website.
   * @example ```true```
   */
  commit_invoice?: boolean | null
  /**
   * The expiration date/time of the access token.
   * @example ```"2018-01-02T12:00:00.000Z"```
   */
  token_expires_at?: string | null

  markets?: Market[] | null
  attachments?: Attachment[] | null
  events?: Event[] | null
  event_stores?: EventStore[] | null
}

interface VertexAccountCreate extends ResourceCreate {
  /**
   * The tax calculator's internal name.
   * @example ```"Personal tax calculator"```
   */
  name: string
  /**
   * The Vertex account kind. One of 'cloud' (default), 'on_demand', or 'on_premise'.
   * @example ```"cloud"```
   */
  kind?: 'cloud' | 'on_demand' | 'on_premise' | null
  /**
   * The Vertex API baseurl, optional for 'cloud' kind.
   * @example ```"yourbaseurl"```
   */
  baseurl?: string | null
  /**
   * The OAuth audience sent with the token request. Defaults to 'verx://migration-api' for 'cloud' kind unless set explicitly.
   * @example ```"verx://xyz"```
   */
  audience?: string | null
  /**
   * The Vertex company code (top-level taxpayer), sent as the seller company on tax calculations and invoices. Max 40 characters.
   * @example ```"MYCOMPANY"```
   */
  company_code?: string | null
  /**
   * The Vertex account client ID.
   * @example ```"xxx-yyy-zzz"```
   */
  client_id: string
  /**
   * The Vertex account client secret.
   * @example ```"xxx-yyy-zzz"```
   */
  client_secret: string
  /**
   * Indicates if the transaction will be recorded and visible on the Vertex website.
   * @example ```true```
   */
  commit_invoice?: boolean | null
}

interface VertexAccountUpdate extends ResourceUpdate {
  /**
   * The tax calculator's internal name.
   * @example ```"Personal tax calculator"```
   */
  name?: string | null
  /**
   * The Vertex account kind. One of 'cloud' (default), 'on_demand', or 'on_premise'.
   * @example ```"cloud"```
   */
  kind?: 'cloud' | 'on_demand' | 'on_premise' | null
  /**
   * The Vertex API baseurl, optional for 'cloud' kind.
   * @example ```"yourbaseurl"```
   */
  baseurl?: string | null
  /**
   * The OAuth audience sent with the token request. Defaults to 'verx://migration-api' for 'cloud' kind unless set explicitly.
   * @example ```"verx://xyz"```
   */
  audience?: string | null
  /**
   * The Vertex company code (top-level taxpayer), sent as the seller company on tax calculations and invoices. Max 40 characters.
   * @example ```"MYCOMPANY"```
   */
  company_code?: string | null
  /**
   * The Vertex account client ID.
   * @example ```"xxx-yyy-zzz"```
   */
  client_id?: string | null
  /**
   * The Vertex account client secret.
   * @example ```"xxx-yyy-zzz"```
   */
  client_secret?: string | null
  /**
   * Indicates if the transaction will be recorded and visible on the Vertex website.
   * @example ```true```
   */
  commit_invoice?: boolean | null
  /**
   * Send this attribute if you want to manually refresh the access token.
   * @example ```true```
   */
  _refresh_token?: boolean | null
}

class VertexAccounts extends ApiResource<VertexAccount> {
  static readonly TYPE: VertexAccountType = 'vertex_accounts' as const

  async create(
    resource: VertexAccountCreate,
    params?: QueryParamsRetrieve<VertexAccount>,
    options?: ResourcesConfig,
  ): Promise<VertexAccount> {
    return this.resources.create<VertexAccountCreate, VertexAccount>(
      { ...resource, type: VertexAccounts.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: VertexAccountUpdate,
    params?: QueryParamsRetrieve<VertexAccount>,
    options?: ResourcesConfig,
  ): Promise<VertexAccount> {
    return this.resources.update<VertexAccountUpdate, VertexAccount>(
      { ...resource, type: VertexAccounts.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: VertexAccounts.TYPE } : id, options)
  }

  async markets(
    vertexAccountId: string | VertexAccount,
    params?: QueryParamsList<Market>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Market>> {
    const _vertexAccountId = (vertexAccountId as VertexAccount).id || (vertexAccountId as string)
    return this.resources.fetch<Market>(
      { type: 'markets' },
      `vertex_accounts/${_vertexAccountId}/markets`,
      params,
      options,
    ) as unknown as ListResponse<Market>
  }

  async attachments(
    vertexAccountId: string | VertexAccount,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _vertexAccountId = (vertexAccountId as VertexAccount).id || (vertexAccountId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `vertex_accounts/${_vertexAccountId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async events(
    vertexAccountId: string | VertexAccount,
    params?: QueryParamsList<Event>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Event>> {
    const _vertexAccountId = (vertexAccountId as VertexAccount).id || (vertexAccountId as string)
    return this.resources.fetch<Event>(
      { type: 'events' },
      `vertex_accounts/${_vertexAccountId}/events`,
      params,
      options,
    ) as unknown as ListResponse<Event>
  }

  async event_stores(
    vertexAccountId: string | VertexAccount,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _vertexAccountId = (vertexAccountId as VertexAccount).id || (vertexAccountId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `vertex_accounts/${_vertexAccountId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async _refresh_token(
    id: string | VertexAccount,
    params?: QueryParamsRetrieve<VertexAccount>,
    options?: ResourcesConfig,
  ): Promise<VertexAccount> {
    return this.resources.update<VertexAccountUpdate, VertexAccount>(
      { id: typeof id === 'string' ? id : id.id, type: VertexAccounts.TYPE, _refresh_token: true },
      params,
      options,
    )
  }

  isVertexAccount(resource: any): resource is VertexAccount {
    return resource.type && resource.type === VertexAccounts.TYPE
  }

  relationship(id: string | ResourceId | null): VertexAccountRel {
    return super.relationshipOneToOne<VertexAccountRel>(id)
  }

  relationshipToMany(...ids: string[]): VertexAccountRel[] {
    return super.relationshipOneToMany<VertexAccountRel>(...ids)
  }

  type(): VertexAccountType {
    return VertexAccounts.TYPE
  }
}

const instance = new VertexAccounts()
export default instance

export type { VertexAccount, VertexAccountCreate, VertexAccounts, VertexAccountType, VertexAccountUpdate }
