import { beforeAll, describe, expect, test } from 'vitest'
import { organizations, subscription_changes, subscriptions } from '../gen/api'
import type { CommerceLayerProvisioningBaseClient } from '../src/commercelayer'
import { CommonData, getClient, handleError, interceptRequest, TestData } from '../test/common'

let cl: CommerceLayerProvisioningBaseClient

beforeAll(async () => {
  cl = await getClient()
})

describe('Custom actions', () => {
  test('a GET action sends no body', async () => {
    cl.addRequestInterceptor((request) => {
      expect(request.options.method).toBe('GET')
      expect(request.url.pathname.endsWith(`/subscriptions/${TestData.id}/usage`)).toBeTruthy()
      expect(request.options.body).toBeUndefined()
      return interceptRequest()
    })

    await subscriptions
      .usage(TestData.id, CommonData.options)
      .catch(handleError)
      .finally(() => cl.removeInterceptor('request'))
  })

  test('a collection action posts a JSON:API object with its relationships', async () => {
    cl.addRequestInterceptor((request) => {
      const { data } = JSON.parse(String(request.options.body))
      expect(request.options.method).toBe('POST')
      expect(request.url.pathname.endsWith('/subscription_changes/preview')).toBeTruthy()
      expect(data.type).toBe('subscription_changes')
      expect(data.id).toBeUndefined()
      expect(data.attributes).toEqual({ kind: 'add', entitlement_code: 'skus', quantity: 2 })
      expect(data.relationships.organization.data).toEqual({ type: 'organizations', id: TestData.id })
      return interceptRequest()
    })

    await subscription_changes
      .preview(
        {
          type: 'subscription_changes',
          kind: 'add',
          entitlement_code: 'skus',
          quantity: 2,
          organization: organizations.relationship(TestData.id),
        },
        CommonData.options,
      )
      .catch(handleError)
      .finally(() => cl.removeInterceptor('request'))
  })
})
