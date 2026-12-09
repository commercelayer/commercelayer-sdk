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
import type { EventStore } from './event_stores'
import type { Promotion, PromotionType } from './promotions'

type CustomPromotionRuleType = 'custom_promotion_rules'
type CustomPromotionRuleRel = ResourceRel & { type: CustomPromotionRuleType }
type PromotionRel = ResourceRel & { type: PromotionType }

export type CustomPromotionRuleSort = Pick<CustomPromotionRule, 'id'> & ResourceSort
// export type CustomPromotionRuleFilter = Pick<CustomPromotionRule, 'id'> & ResourceFilter

/**
 * The Custom promotion rule object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/custom_promotion_rules endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/custom_promotion_rules/object
 */
interface CustomPromotionRule extends Resource {
  readonly type: CustomPromotionRuleType

  /**
   * The filters used to trigger promotion on the matching order and its relationships attributes.
   * @example ```{"status_eq":"pending","line_items_sku_code_eq":"AAA"}```
   */
  filters?: Record<string, any> | null

  promotion?: Promotion | null
  event_stores?: EventStore[] | null
}

interface CustomPromotionRuleCreate extends ResourceCreate {
  /**
   * The filters used to trigger promotion on the matching order and its relationships attributes.
   * @example ```{"status_eq":"pending","line_items_sku_code_eq":"AAA"}```
   */
  filters?: Record<string, any> | null

  promotion: PromotionRel
}

interface CustomPromotionRuleUpdate extends ResourceUpdate {
  /**
   * The filters used to trigger promotion on the matching order and its relationships attributes.
   * @example ```{"status_eq":"pending","line_items_sku_code_eq":"AAA"}```
   */
  filters?: Record<string, any> | null

  promotion?: PromotionRel | null
}

class CustomPromotionRules extends ApiResource<CustomPromotionRule> {
  static readonly TYPE: CustomPromotionRuleType = 'custom_promotion_rules' as const

  async create(
    resource: CustomPromotionRuleCreate,
    params?: QueryParamsRetrieve<CustomPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CustomPromotionRule> {
    return this.resources.create<CustomPromotionRuleCreate, CustomPromotionRule>(
      { ...resource, type: CustomPromotionRules.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: CustomPromotionRuleUpdate,
    params?: QueryParamsRetrieve<CustomPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CustomPromotionRule> {
    return this.resources.update<CustomPromotionRuleUpdate, CustomPromotionRule>(
      { ...resource, type: CustomPromotionRules.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: CustomPromotionRules.TYPE } : id, options)
  }

  async promotion(
    customPromotionRuleId: string | CustomPromotionRule,
    params?: QueryParamsRetrieve<Promotion>,
    options?: ResourcesConfig,
  ): Promise<Promotion> {
    const _customPromotionRuleId =
      (customPromotionRuleId as CustomPromotionRule).id || (customPromotionRuleId as string)
    return this.resources.fetch<Promotion>(
      { type: 'promotions' },
      `custom_promotion_rules/${_customPromotionRuleId}/promotion`,
      params,
      options,
    ) as unknown as Promotion
  }

  async event_stores(
    customPromotionRuleId: string | CustomPromotionRule,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _customPromotionRuleId =
      (customPromotionRuleId as CustomPromotionRule).id || (customPromotionRuleId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `custom_promotion_rules/${_customPromotionRuleId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  isCustomPromotionRule(resource: any): resource is CustomPromotionRule {
    return resource.type && resource.type === CustomPromotionRules.TYPE
  }

  relationship(id: string | ResourceId | null): CustomPromotionRuleRel {
    return super.relationshipOneToOne<CustomPromotionRuleRel>(id)
  }

  relationshipToMany(...ids: string[]): CustomPromotionRuleRel[] {
    return super.relationshipOneToMany<CustomPromotionRuleRel>(...ids)
  }

  type(): CustomPromotionRuleType {
    return CustomPromotionRules.TYPE
  }
}

const instance = new CustomPromotionRules()
export default instance

export type {
  CustomPromotionRule,
  CustomPromotionRuleCreate,
  CustomPromotionRules,
  CustomPromotionRuleType,
  CustomPromotionRuleUpdate,
}
