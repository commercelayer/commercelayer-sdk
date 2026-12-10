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
import type { Coupon, CouponType } from './coupons'
import type { EventStore } from './event_stores'
import type { Promotion, PromotionType } from './promotions'

type CouponCodesPromotionRuleType = 'coupon_codes_promotion_rules'
type CouponCodesPromotionRuleRel = ResourceRel & { type: CouponCodesPromotionRuleType }
type PromotionRel = ResourceRel & { type: PromotionType }
type CouponRel = ResourceRel & { type: CouponType }

export type CouponCodesPromotionRuleSort = Pick<CouponCodesPromotionRule, 'id'> & ResourceSort
// export type CouponCodesPromotionRuleFilter = Pick<CouponCodesPromotionRule, 'id'> & ResourceFilter

/**
 * The Coupon codes promotion rule object is returned as part of the response body of each successful list, retrieve, create, update or delete API call to the /api/coupon_codes_promotion_rules endpoint.
 *
 * @link https://docs.commercelayer.io/core-api-reference/coupon_codes_promotion_rules/object
 */
interface CouponCodesPromotionRule extends Resource {
  readonly type: CouponCodesPromotionRuleType

  promotion?: Promotion | null
  event_stores?: EventStore[] | null
  coupons?: Coupon[] | null
}

interface CouponCodesPromotionRuleCreate extends ResourceCreate {
  promotion: PromotionRel
  coupons?: CouponRel[] | null
}

interface CouponCodesPromotionRuleUpdate extends ResourceUpdate {
  promotion?: PromotionRel | null
  coupons?: CouponRel[] | null
}

class CouponCodesPromotionRules extends ApiResource<CouponCodesPromotionRule> {
  static readonly TYPE: CouponCodesPromotionRuleType = 'coupon_codes_promotion_rules' as const

  async create(
    resource: CouponCodesPromotionRuleCreate,
    params?: QueryParamsRetrieve<CouponCodesPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CouponCodesPromotionRule> {
    return this.resources.create<CouponCodesPromotionRuleCreate, CouponCodesPromotionRule>(
      { ...resource, type: CouponCodesPromotionRules.TYPE },
      params,
      options,
    )
  }

  async update(
    resource: CouponCodesPromotionRuleUpdate,
    params?: QueryParamsRetrieve<CouponCodesPromotionRule>,
    options?: ResourcesConfig,
  ): Promise<CouponCodesPromotionRule> {
    return this.resources.update<CouponCodesPromotionRuleUpdate, CouponCodesPromotionRule>(
      { ...resource, type: CouponCodesPromotionRules.TYPE },
      params,
      options,
    )
  }

  async delete(id: string | ResourceId, options?: ResourcesConfig): Promise<void> {
    await this.resources.delete(typeof id === 'string' ? { id, type: CouponCodesPromotionRules.TYPE } : id, options)
  }

  async promotion(
    couponCodesPromotionRuleId: string | CouponCodesPromotionRule,
    params?: QueryParamsRetrieve<Promotion>,
    options?: ResourcesConfig,
  ): Promise<Promotion> {
    const _couponCodesPromotionRuleId =
      (couponCodesPromotionRuleId as CouponCodesPromotionRule).id || (couponCodesPromotionRuleId as string)
    return this.resources.fetch<Promotion>(
      { type: 'promotions' },
      `coupon_codes_promotion_rules/${_couponCodesPromotionRuleId}/promotion`,
      params,
      options,
    ) as unknown as Promotion
  }

  async event_stores(
    couponCodesPromotionRuleId: string | CouponCodesPromotionRule,
    params?: QueryParamsList<EventStore>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<EventStore>> {
    const _couponCodesPromotionRuleId =
      (couponCodesPromotionRuleId as CouponCodesPromotionRule).id || (couponCodesPromotionRuleId as string)
    return this.resources.fetch<EventStore>(
      { type: 'event_stores' },
      `coupon_codes_promotion_rules/${_couponCodesPromotionRuleId}/event_stores`,
      params,
      options,
    ) as unknown as ListResponse<EventStore>
  }

  async coupons(
    couponCodesPromotionRuleId: string | CouponCodesPromotionRule,
    params?: QueryParamsList<Coupon>,
    options?: ResourcesConfig,
  ): Promise<ListResponse<Coupon>> {
    const _couponCodesPromotionRuleId =
      (couponCodesPromotionRuleId as CouponCodesPromotionRule).id || (couponCodesPromotionRuleId as string)
    return this.resources.fetch<Coupon>(
      { type: 'coupons' },
      `coupon_codes_promotion_rules/${_couponCodesPromotionRuleId}/coupons`,
      params,
      options,
    ) as unknown as ListResponse<Coupon>
  }

  isCouponCodesPromotionRule(resource: any): resource is CouponCodesPromotionRule {
    return resource.type && resource.type === CouponCodesPromotionRules.TYPE
  }

  relationship(id: string | ResourceId | null): CouponCodesPromotionRuleRel {
    return super.relationshipOneToOne<CouponCodesPromotionRuleRel>(id)
  }

  relationshipToMany(...ids: string[]): CouponCodesPromotionRuleRel[] {
    return super.relationshipOneToMany<CouponCodesPromotionRuleRel>(...ids)
  }

  type(): CouponCodesPromotionRuleType {
    return CouponCodesPromotionRules.TYPE
  }
}

const instance = new CouponCodesPromotionRules()
export default instance

export type {
  CouponCodesPromotionRule,
  CouponCodesPromotionRuleCreate,
  CouponCodesPromotionRules,
  CouponCodesPromotionRuleType,
  CouponCodesPromotionRuleUpdate,
}
