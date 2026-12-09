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
import type { Sku, SkuType } from './skus'
import type { TaxCalculator, TaxCalculatorType } from './tax_calculators'

type TaxCategoryType = 'tax_categories'
type TaxCategoryRel = ResourceRel & { type: TaxCategoryType }
type SkuRel = ResourceRel & { type: SkuType }
type TaxCalculatorRel = ResourceRel & { type: TaxCalculatorType }

export type TaxCategorySort = Pick<TaxCategory, 'id' | 'code'> & ResourceSort
// export type TaxCategoryFilter = Pick<TaxCategory, 'id' | 'code'> & ResourceFilter

/**
 * The Tax category object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/tax_categories endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/tax_categories/object
 */
interface TaxCategory extends Resource {
  readonly type: TaxCategoryType

  /**
   * The tax category identifier code, specific for a particular tax calculator.
   * @example ```"31000"```
   */
  code: string
  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null

  sku?: Sku | null
  tax_calculator?: TaxCalculator | null
  attachments?: Attachment[] | null
  event_stores?: EventStore[] | null
}

interface TaxCategoryCreate extends ResourceCreate {
  /**
   * The tax category identifier code, specific for a particular tax calculator.
   * @example ```"31000"```
   */
  code: string
  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null

  sku: SkuRel
  tax_calculator: TaxCalculatorRel
}

interface TaxCategoryUpdate extends ResourceUpdate {
  /**
   * The tax category identifier code, specific for a particular tax calculator.
   * @example ```"31000"```
   */
  code?: string | null
  /**
   * The code of the associated SKU.
   * @example ```"TSHIRTMM000000FFFFFFXLXX"```
   */
  sku_code?: string | null

  sku?: SkuRel | null
}

class TaxCategories extends ApiResource<TaxCategory> {
  static readonly TYPE: TaxCategoryType = 'tax_categories' as const

  async create(
    resource: TaxCategoryCreate,
    params?: QueryParamsRetrieve<TaxCategory>,
    options?: ResourcesConfig,
  ): Promise<TaxCategory> {
    return this.resources.create<TaxCategoryCreate, TaxCategory>(
      { ...resource, type: TaxCategories.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: TaxCategoryUpdate,
    params?: QueryParamsRetrieve<TaxCategory>,
    options?: ResourcesConfig,
  ): Promise<TaxCategory> {
    return this.resources.update<TaxCategoryUpdate, TaxCategory>(
      { ...resource, type: TaxCategories.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: TaxCategories.TYPE } : id, options)
  }

  async sku(
    taxCategoryId: string | TaxCategory,
    params?: QueryParamsRetrieve<Sku>,
    options?: ResourcesConfig,
  ): Promise<Sku> {
    const _taxCategoryId = (taxCategoryId as TaxCategory).id || (taxCategoryId as string)
    return this.resources.fetch<Sku>(
      { type: 'skus' },
      `tax_categories/${_taxCategoryId}/sku`,
      params,
      options,
    ) as unknown as Sku
  }

  async tax_calculator(
    taxCategoryId: string | TaxCategory,
    params?: QueryParamsRetrieve<TaxCalculator>,
    options?: ResourcesConfig,
  ): Promise<TaxCalculator> {
    const _taxCategoryId = (taxCategoryId as TaxCategory).id || (taxCategoryId as string)
    return this.resources.fetch<TaxCalculator>(
      { type: 'tax_calculators' },
      `tax_categories/${_taxCategoryId}/tax_calculator`,
      params,
      options,
    ) as unknown as TaxCalculator
  }

  async attachments(
    taxCategoryId: string | TaxCategory,
    params?: QueryParamsList<Attachment>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Attachment>> {
    const _taxCategoryId = (taxCategoryId as TaxCategory).id || (taxCategoryId as string)
    return this.resources.fetch<Attachment>(
      { type: 'attachments' },
      `tax_categories/${_taxCategoryId}/attachments`,
      params,
      options,
    ) as unknown as ListResponse<Attachment>
  }

  async event_stores(
    taxCategoryId: string | TaxCategory,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _taxCategoryId = (taxCategoryId as TaxCategory).id || (taxCategoryId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `tax_categories/${_taxCategoryId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isTaxCategory(resource: any): resource is TaxCategory {
    return resource.type && resource.type === TaxCategories.TYPE
  }

  relationship(id: string | ResourceId | null): TaxCategoryRel {
    return super.relationshipOneToOne<TaxCategoryRel>(id)
  }

  relationshipToMany(...ids: string[]): TaxCategoryRel[] {
    return super.relationshipOneToMany<TaxCategoryRel>(...ids)
  }

  type(): TaxCategoryType {
    return TaxCategories.TYPE
  }
}

const instance = new TaxCategories()
export default instance

export type { TaxCategories, TaxCategory, TaxCategoryCreate, TaxCategoryType, TaxCategoryUpdate }
