import type { CollectionConfig } from 'payload'
import { collectionAccess, hasResourcePermission } from '../access/collectionAccess'
import { clientUserCanRead } from '../access/resources'

export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    group: 'Sales',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'source', 'status', 'createdAt'],
    hidden: ({ user }) => !clientUserCanRead(user, 'enquiries'),
  },
  defaultSort: '-createdAt',
  access: {
    ...collectionAccess('enquiries'),
    create: () => false,
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Contacted', value: 'contacted' },
        { label: 'Won', value: 'won' },
        { label: 'Lost', value: 'lost' },
      ],
    },
    { name: 'source', type: 'select', required: true, options: [
      { label: 'Contact page', value: 'contact-page' },
      { label: 'Project enquiry', value: 'contact-me' },
      { label: 'Team profile', value: 'team-profile' },
    ] },
    { name: 'teamMember', type: 'text' },
    { name: 'name', type: 'text', required: true, admin: { readOnly: true } },
    {
      name: 'email', type: 'text', required: true, admin: { readOnly: true },
      access: { read: ({ req }) => hasResourcePermission(req, 'enquiries', 'read') },
    },
    { name: 'company', type: 'text', admin: { readOnly: true } },
    { name: 'website', type: 'text', admin: { readOnly: true } },
    { name: 'interests', type: 'text', admin: { readOnly: true } },
    { name: 'budget', type: 'text', admin: { readOnly: true } },
    { name: 'exactBudget', type: 'text', admin: { readOnly: true } },
    { name: 'timeline', type: 'text', admin: { readOnly: true } },
    {
      name: 'message', type: 'textarea', required: true, admin: { readOnly: true },
      access: { read: ({ req }) => hasResourcePermission(req, 'enquiries', 'read') },
    },
  ],
}
