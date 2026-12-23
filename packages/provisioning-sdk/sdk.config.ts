import type { TargetConfig } from '@commercelayer/sdk-generator/target'

/**
 * Provisioning API target. Declares everything the public resources schema
 * cannot express.
 */
const config: TargetConfig = {
  name: 'provisioning',
  environments: {
    production: 'provisioning.commercelayer.io',
    staging: 'provisioning.commercelayer.co',
    staging1: 'provisioning.stg1.commercelayer.co',
    staging2: 'provisioning.stg2.commercelayer.co',
    staging3: 'provisioning.stg3.commercelayer.co',
  },
  // Not organization-scoped: requests go to provisioning.<domain>/api
  apiSubdomain: 'provisioning',
  // provisioning-api-reference was retired: every page there is a 404
  docsPath: 'provisioning/api-reference',
  clientName: 'CommerceLayerProvisioning',
  clientBaseName: 'CommerceLayerProvisioningBaseClient',
  staticName: 'CommerceLayerProvisioningStatic',
  // Bundle client only. 2.10.2 published a single entry point and gains no
  // tree-shakeable single-client surface.
  singleClient: false,
  // The Provisioning API has no `tags` resource, so the taggable machinery is
  // omitted rather than generated empty.
  taggable: false,
  // No deprecated bundle alias: provisioning has no sdk6-era history.
  // Present in the schema but deliberately not exposed.
  exclude: ['billing_profiles'],
  // Non-CRUD endpoints the schema cannot describe.
  actions: {
    memberships: [{ name: 'resend', method: 'POST', path: 'resend' }],
    organizations: [
      { name: 'transfer_ownership', method: 'PATCH', path: 'transfer_ownership', payload: 'TransferOwnershipDataType' },
      { name: 'usage', method: 'GET', path: 'usage', returns: 'OrganizationUsage' },
      {
        name: 'ask_owner',
        method: 'POST',
        path: 'ask_owner',
        payload: 'OrganizationAskOwnerDataType',
        returns: 'OwnerRequest',
      },
    ],
    subscriptions: [
      { name: 'setup_intent', method: 'POST', path: 'setup_intent', returns: 'SetupIntent' },
      {
        name: 'payment_method',
        method: 'POST',
        path: 'payment_method',
        payload: 'SubscriptionPaymentMethodDataType',
        returns: 'SubscriptionPaymentMethod',
      },
      { name: 'usage', method: 'GET', path: 'usage', returns: 'SubscriptionUsage' },
      { name: 'cancel', method: 'POST', path: 'cancel', returns: 'SubscriptionEnding' },
      { name: 'resume', method: 'POST', path: 'resume', returns: 'SubscriptionEnding' },
      { name: 'pay', method: 'POST', path: 'pay', returns: 'SubscriptionPayment' },
      {
        name: 'upgrade',
        method: 'POST',
        path: 'upgrade',
        payload: 'SubscriptionUpgradeDataType',
        returns: 'SubscriptionUpgraded',
      },
      {
        name: 'upgrade_preview',
        method: 'POST',
        path: 'upgrade/preview',
        payload: 'SubscriptionUpgradeDataType',
        returns: 'SubscriptionUpgradePreview',
      },
    ],
    subscription_changes: [
      {
        name: 'preview',
        method: 'POST',
        path: 'preview',
        collection: true,
        payload: 'SubscriptionChangePreviewDataType',
        returns: 'SubscriptionChangePreview',
      },
    ],
  },
}

export default config
