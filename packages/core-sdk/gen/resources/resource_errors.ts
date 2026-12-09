import type { QueryParamsList, QueryParamsRetrieveByType } from '@runtime/query'
import type {
  ListResponse,
  Resource,
  ResourceId,
  ResourceRel,
  ResourceSort,
  /* ResourceFilter */ ResourcesConfig,
} from '@runtime/resource'
import { ApiResource } from '@runtime/resource'

import type { EventStore } from './event_stores'
import type { OrderSubscription } from './order_subscriptions'
import type { Order } from './orders'
import type { Return } from './returns'

type ResourceErrorType = 'resource_errors'
type ResourceErrorRel = ResourceRel & { type: ResourceErrorType }

export type ResourceErrorSort = Pick<ResourceError, 'id' | 'name' | 'code'> & ResourceSort
// export type ResourceErrorFilter = Pick<ResourceError, 'id' | 'name' | 'code' | 'message'> & ResourceFilter

/**
 * The Resource error object is returned as part of the response body of each successful list or retrieve API call to the /api/resource_errors endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/resource_errors/object
 */
interface ResourceError extends Resource {
  readonly type: ResourceErrorType

  /**
   * The resource attribute name related to the error.
   * @example ```"number"```
   */
  name: string
  /**
   * The error code.
   * @example ```"BLANK"```
   */
  code: string
  /**
   * The error message.
   * @example ```"can't be blank"```
   */
  message: string

  resource?: ResourceErrorResource | null
  event_stores?: EventStore[] | null
}

/** A resource that `ResourceError.resource` can hold. */
type ResourceErrorResource = Order | Return | OrderSubscription

class ResourceErrors extends ApiResource<ResourceError> {
  static readonly TYPE: ResourceErrorType = 'resource_errors' as const

  async resource(
    resourceErrorId: string | ResourceError,
    params?: QueryParamsRetrieveByType<ResourceErrorResource>,
    options?: ResourcesConfig,
  ): Promise<ResourceErrorResource> {
    const _resourceErrorId = (resourceErrorId as ResourceError).id || (resourceErrorId as string)
    return this.resources.fetch<ResourceErrorResource>(
      { type: 'orders' },
      `resource_errors/${_resourceErrorId}/resource`,
      params,
      options,
    ) as unknown as ResourceErrorResource
  }

  async event_stores(
    resourceErrorId: string | ResourceError,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _resourceErrorId = (resourceErrorId as ResourceError).id || (resourceErrorId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `resource_errors/${_resourceErrorId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isResourceError(resource: any): resource is ResourceError {
    return resource.type && resource.type === ResourceErrors.TYPE
  }

  relationship(id: string | ResourceId | null): ResourceErrorRel {
    return super.relationshipOneToOne<ResourceErrorRel>(id)
  }

  relationshipToMany(...ids: string[]): ResourceErrorRel[] {
    return super.relationshipOneToMany<ResourceErrorRel>(...ids)
  }

  type(): ResourceErrorType {
    return ResourceErrors.TYPE
  }
}

const instance = new ResourceErrors()
export default instance

export type { ResourceError, ResourceErrorResource, ResourceErrors, ResourceErrorType }
