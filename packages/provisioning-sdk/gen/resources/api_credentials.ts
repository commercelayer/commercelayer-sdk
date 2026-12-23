import type { QueryParamsRetrieve } from '@runtime/query'
import type {
  Resource,
  ResourceCreate,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
  ResourceUpdate,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'

import type { Organization, OrganizationType } from './organizations'
import type { Role, RoleType } from './roles'

type ApiCredentialType = 'api_credentials'
type ApiCredentialRel = ResourceRel & { type: ApiCredentialType }
type OrganizationRel = ResourceRel & { type: OrganizationType }
type RoleRel = ResourceRel & { type: RoleType }

export type ApiCredentialSort = Pick<ApiCredential, 'id' | 'name' | 'expiring_secret_at' | 'mode'> & ResourceSort
// export type ApiCredentialFilter = Pick<ApiCredential, 'id' | 'name' | 'kind' | 'confidential' | 'redirect_uri' | 'client_id' | 'expiring_secret_at' | 'scopes' | 'expires_in' | 'mode' | 'custom'> & ResourceFilter

/**
 * The Api credential object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/api_credentials endpoint.
 *
 * @link https://docs.commercelayer.io/provisioning/api-reference/api_credentials/object
 */
interface ApiCredential extends Resource {
  readonly type: ApiCredentialType

  /**
   * The API credential internal name.
   * @example ```"My app"```
   */
  name: string
  /**
   * The API credential kind, can be one of: `webapp`, `sales_channel`, `integration` or the kind of app you want to fork (e.g. `orders`, `imports`, etc.).
   * @example ```"sales_channel"```
   */
  kind: string
  /**
   * Indicates if the API credential it's confidential.
   * @example ```true```
   */
  confidential: boolean
  /**
   * The API credential redirect URI. It must be an HTTPS URI, unless its host is a loopback address (localhost, 127.0.0.1 or [::1]) used by a local OAuth client.
   * @example ```"https://bluebrand.com/img/logo.svg"```
   */
  redirect_uri?: string | null
  /**
   * The API credential unique ID.
   * @example ```"xxxx-yyyy-zzzz"```
   */
  client_id: string
  /**
   * The API credential unique secret.
   * @example ```"xxxx-yyyy-zzzz"```
   */
  client_secret: string
  /**
   * The previous API credential secret, still accepted until `expiring_secret_at`. `null` when no rotation is active.
   * @example ```"xxxx-yyyy-zzzz"```
   */
  expiring_secret?: string | null
  /**
   * Time at which the previously rotated secret stops being valid. Stays set after that time. `null` before any rotation.
   * @example ```"2018-01-01T12:00:00.000Z"```
   */
  expiring_secret_at?: string | null
  /**
   * Indicates if a previous secret is still accepted. `false` once `expiring_secret_at` has passed, and before any rotation.
   * @example ```true```
   */
  expiring_secret_active?: boolean | null
  /**
   * The API credential scopes.
   * @example ```"market:all market:9 market:122 market:6 stock_location:6 stock_location:33"```
   */
  scopes: string
  /**
   * The lifetime of the access token in seconds (min. `7200`, max. `31536000`. Default is `14400` for Sales channels and `7200` for other client types).
   * @example ```7200```
   */
  expires_in?: number | null
  /**
   * Indicates the environment the resource belongs to (one of `test` or `live`).
   * @example ```"test"```
   */
  mode?: string | null
  /**
   * Indicates if the API credential is used to create a custom app (e.g. fork a hosted app).
   */
  custom?: boolean | null

  organization?: Organization | null
  role?: Role | null
}

interface ApiCredentialCreate extends ResourceCreate {
  /**
   * The API credential internal name.
   * @example ```"My app"```
   */
  name: string
  /**
   * The API credential kind, can be one of: `webapp`, `sales_channel`, `integration` or the kind of app you want to fork (e.g. `orders`, `imports`, etc.).
   * @example ```"sales_channel"```
   */
  kind: string
  /**
   * The API credential redirect URI. It must be an HTTPS URI, unless its host is a loopback address (localhost, 127.0.0.1 or [::1]) used by a local OAuth client.
   * @example ```"https://bluebrand.com/img/logo.svg"```
   */
  redirect_uri?: string | null
  /**
   * The lifetime of the access token in seconds (min. `7200`, max. `31536000`. Default is `14400` for Sales channels and `7200` for other client types).
   * @example ```7200```
   */
  expires_in?: number | null
  /**
   * Indicates the environment the resource belongs to (one of `test` or `live`).
   * @example ```"test"```
   */
  mode?: string | null
  /**
   * Indicates if the API credential is used to create a custom app (e.g. fork a hosted app).
   */
  custom?: boolean | null

  organization: OrganizationRel
  role?: RoleRel | null
}

interface ApiCredentialUpdate extends ResourceUpdate {
  /**
   * The API credential internal name.
   * @example ```"My app"```
   */
  name?: string | null
  /**
   * The API credential redirect URI. It must be an HTTPS URI, unless its host is a loopback address (localhost, 127.0.0.1 or [::1]) used by a local OAuth client.
   * @example ```"https://bluebrand.com/img/logo.svg"```
   */
  redirect_uri?: string | null
  /**
   * Send this attribute to rotate the client secret. The previous secret stays valid until `expiring_secret_at`.
   * @example ```true```
   */
  _rotate_secret?: boolean | null
  /**
   * The lifetime of the access token in seconds (min. `7200`, max. `31536000`. Default is `14400` for Sales channels and `7200` for other client types).
   * @example ```7200```
   */
  expires_in?: number | null

  role?: RoleRel | null
}

class ApiCredentials extends ApiResource<ApiCredential> {
  static readonly TYPE: ApiCredentialType = 'api_credentials' as const

  async create(
    resource: ApiCredentialCreate,
    params?: QueryParamsRetrieve<ApiCredential>,
    options?: ResourcesConfig,
  ): Promise<ApiCredential> {
    return this.resources.create<ApiCredentialCreate, ApiCredential>(
      { ...resource, type: ApiCredentials.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: ApiCredentialUpdate,
    params?: QueryParamsRetrieve<ApiCredential>,
    options?: ResourcesConfig,
  ): Promise<ApiCredential> {
    return this.resources.update<ApiCredentialUpdate, ApiCredential>(
      { ...resource, type: ApiCredentials.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: ApiCredentials.TYPE } : id, options)
  }

  async organization(
    apiCredentialId: string | ApiCredential,
    params?: QueryParamsRetrieve<Organization>,
    options?: ResourcesConfig,
  ): Promise<Organization> {
    const _apiCredentialId = (apiCredentialId as ApiCredential).id || (apiCredentialId as string)
    return this.resources.fetch<Organization>(
      { type: 'organizations' },
      `api_credentials/${_apiCredentialId}/organization`,
      params,
      options,
    ) as unknown as Organization
  }

  async role(
    apiCredentialId: string | ApiCredential,
    params?: QueryParamsRetrieve<Role>,
    options?: ResourcesConfig,
  ): Promise<Role> {
    const _apiCredentialId = (apiCredentialId as ApiCredential).id || (apiCredentialId as string)
    return this.resources.fetch<Role>(
      { type: 'roles' },
      `api_credentials/${_apiCredentialId}/role`,
      params,
      options,
    ) as unknown as Role
  }

  async _rotate_secret(
    id: string | ApiCredential,
    params?: QueryParamsRetrieve<ApiCredential>,
    options?: ResourcesConfig,
  ): Promise<ApiCredential> {
    return this.resources.update<ApiCredentialUpdate, ApiCredential>(
      { id: typeof id === 'string' ? id : id.id, type: ApiCredentials.TYPE, _rotate_secret: true },
      params,
      options,
    )
  }

  isApiCredential(resource: any): resource is ApiCredential {
    return resource.type && resource.type === ApiCredentials.TYPE
  }

  relationship(id: string | ResourceId | null): ApiCredentialRel {
    return super.relationshipOneToOne<ApiCredentialRel>(id)
  }

  relationshipToMany(...ids: string[]): ApiCredentialRel[] {
    return super.relationshipOneToMany<ApiCredentialRel>(...ids)
  }

  type(): ApiCredentialType {
    return ApiCredentials.TYPE
  }
}

const instance = new ApiCredentials()
export default instance

export type { ApiCredential, ApiCredentialCreate, ApiCredentials, ApiCredentialType, ApiCredentialUpdate }
