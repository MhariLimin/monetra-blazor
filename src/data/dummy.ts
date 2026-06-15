export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string | null;
  status: 'active' | 'churned' | 'lead';
  mrr: number;
  created_at: string;
}

export interface Subscription {
  id: string;
  customer_id: string;
  customer_name: string;
  plan_name: string;
  status: 'active' | 'suspended' | 'cancelled' | 'trial';
  amount: number;
  billing_cycle: 'monthly' | 'yearly';
  start_date: string;
  end_date: string | null;
  created_at: string;
}

export interface Invoice {
  id: string;
  customer_id: string;
  customer_name: string;
  subscription_id: string | null;
  amount: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  due_date: string;
  paid_at: string | null;
  created_at: string;
}

export interface Activity {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  description: string;
  created_at: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  customers: number;
}

export const customers: Customer[] = [
  { id: '1', name: 'Sarah Chen', email: 'sarah@acmecorp.com', company: 'Acme Corp', status: 'active', mrr: 499, created_at: '2025-01-15T10:00:00Z' },
  { id: '2', name: 'James Wilson', email: 'james@techflow.io', company: 'TechFlow', status: 'active', mrr: 999, created_at: '2025-02-20T14:30:00Z' },
  { id: '3', name: 'Maria Garcia', email: 'maria@cloudsync.co', company: 'CloudSync', status: 'active', mrr: 249, created_at: '2025-03-01T09:15:00Z' },
  { id: '4', name: 'David Kim', email: 'david@novatech.dev', company: 'NovaTech', status: 'churned', mrr: 0, created_at: '2025-01-10T11:00:00Z' },
  { id: '5', name: 'Emily Brown', email: 'emily@datawise.com', company: 'DataWise', status: 'active', mrr: 749, created_at: '2025-04-05T16:45:00Z' },
  { id: '6', name: 'Robert Taylor', email: 'robert@infrastack.io', company: 'InfraStack', status: 'active', mrr: 1499, created_at: '2025-02-14T08:20:00Z' },
  { id: '7', name: 'Lisa Anderson', email: 'lisa@scaleup.co', company: 'ScaleUp', status: 'lead', mrr: 0, created_at: '2025-06-01T13:00:00Z' },
  { id: '8', name: 'Michael Chang', email: 'michael@pipeline.dev', company: 'Pipeline', status: 'active', mrr: 599, created_at: '2025-03-22T10:30:00Z' },
  { id: '9', name: 'Jessica Martinez', email: 'jessica@flowstate.io', company: 'FlowState', status: 'active', mrr: 349, created_at: '2025-05-10T15:15:00Z' },
  { id: '10', name: 'Thomas Wright', email: 'thomas@buildkit.co', company: 'BuildKit', status: 'churned', mrr: 0, created_at: '2025-01-25T07:45:00Z' },
  { id: '11', name: 'Amanda Foster', email: 'amanda@launchpad.dev', company: 'LaunchPad', status: 'active', mrr: 899, created_at: '2025-04-18T12:00:00Z' },
  { id: '12', name: 'Kevin Patel', email: 'kevin@syncbase.io', company: 'SyncBase', status: 'lead', mrr: 0, created_at: '2025-06-05T09:30:00Z' },
];

export const subscriptions: Subscription[] = [
  { id: '1', customer_id: '1', customer_name: 'Sarah Chen', plan_name: 'Business', status: 'active', amount: 499, billing_cycle: 'monthly', start_date: '2025-01-15', end_date: null, created_at: '2025-01-15T10:00:00Z' },
  { id: '2', customer_id: '2', customer_name: 'James Wilson', plan_name: 'Enterprise', status: 'active', amount: 999, billing_cycle: 'monthly', start_date: '2025-02-20', end_date: null, created_at: '2025-02-20T14:30:00Z' },
  { id: '3', customer_id: '3', customer_name: 'Maria Garcia', plan_name: 'Starter', status: 'active', amount: 249, billing_cycle: 'monthly', start_date: '2025-03-01', end_date: null, created_at: '2025-03-01T09:15:00Z' },
  { id: '4', customer_id: '4', customer_name: 'David Kim', plan_name: 'Business', status: 'cancelled', amount: 499, billing_cycle: 'monthly', start_date: '2025-01-10', end_date: '2025-04-10', created_at: '2025-01-10T11:00:00Z' },
  { id: '5', customer_id: '5', customer_name: 'Emily Brown', plan_name: 'Business', status: 'active', amount: 749, billing_cycle: 'monthly', start_date: '2025-04-05', end_date: null, created_at: '2025-04-05T16:45:00Z' },
  { id: '6', customer_id: '6', customer_name: 'Robert Taylor', plan_name: 'Enterprise', status: 'active', amount: 1499, billing_cycle: 'monthly', start_date: '2025-02-14', end_date: null, created_at: '2025-02-14T08:20:00Z' },
  { id: '7', customer_id: '8', customer_name: 'Michael Chang', plan_name: 'Business', status: 'active', amount: 599, billing_cycle: 'monthly', start_date: '2025-03-22', end_date: null, created_at: '2025-03-22T10:30:00Z' },
  { id: '8', customer_id: '9', customer_name: 'Jessica Martinez', plan_name: 'Starter', status: 'active', amount: 349, billing_cycle: 'monthly', start_date: '2025-05-10', end_date: null, created_at: '2025-05-10T15:15:00Z' },
  { id: '9', customer_id: '10', customer_name: 'Thomas Wright', plan_name: 'Starter', status: 'cancelled', amount: 249, billing_cycle: 'monthly', start_date: '2025-01-25', end_date: '2025-03-25', created_at: '2025-01-25T07:45:00Z' },
  { id: '10', customer_id: '11', customer_name: 'Amanda Foster', plan_name: 'Business', status: 'active', amount: 899, billing_cycle: 'monthly', start_date: '2025-04-18', end_date: null, created_at: '2025-04-18T12:00:00Z' },
  { id: '11', customer_id: '2', customer_name: 'James Wilson', plan_name: 'Enterprise', status: 'trial', amount: 999, billing_cycle: 'yearly', start_date: '2025-06-01', end_date: '2025-07-01', created_at: '2025-06-01T10:00:00Z' },
  { id: '12', customer_id: '3', customer_name: 'Maria Garcia', plan_name: 'Business', status: 'suspended', amount: 499, billing_cycle: 'monthly', start_date: '2025-04-01', end_date: null, created_at: '2025-04-01T09:00:00Z' },
];

export const invoices: Invoice[] = [
  { id: 'INV-001', customer_id: '1', customer_name: 'Sarah Chen', subscription_id: '1', amount: 499, status: 'paid', due_date: '2025-06-01', paid_at: '2025-05-28T10:00:00Z', created_at: '2025-05-28T10:00:00Z' },
  { id: 'INV-002', customer_id: '2', customer_name: 'James Wilson', subscription_id: '2', amount: 999, status: 'paid', due_date: '2025-06-01', paid_at: '2025-05-30T14:30:00Z', created_at: '2025-05-30T14:30:00Z' },
  { id: 'INV-003', customer_id: '3', customer_name: 'Maria Garcia', subscription_id: '3', amount: 249, status: 'pending', due_date: '2025-06-15', paid_at: null, created_at: '2025-06-01T09:15:00Z' },
  { id: 'INV-004', customer_id: '5', customer_name: 'Emily Brown', subscription_id: '5', amount: 749, status: 'paid', due_date: '2025-06-01', paid_at: '2025-05-29T16:45:00Z', created_at: '2025-05-29T16:45:00Z' },
  { id: 'INV-005', customer_id: '6', customer_name: 'Robert Taylor', subscription_id: '6', amount: 1499, status: 'paid', due_date: '2025-06-01', paid_at: '2025-05-31T08:20:00Z', created_at: '2025-05-31T08:20:00Z' },
  { id: 'INV-006', customer_id: '8', customer_name: 'Michael Chang', subscription_id: '7', amount: 599, status: 'overdue', due_date: '2025-05-15', paid_at: null, created_at: '2025-05-01T10:30:00Z' },
  { id: 'INV-007', customer_id: '9', customer_name: 'Jessica Martinez', subscription_id: '8', amount: 349, status: 'pending', due_date: '2025-06-10', paid_at: null, created_at: '2025-06-01T15:15:00Z' },
  { id: 'INV-008', customer_id: '11', customer_name: 'Amanda Foster', subscription_id: '10', amount: 899, status: 'draft', due_date: '2025-07-01', paid_at: null, created_at: '2025-06-12T12:00:00Z' },
  { id: 'INV-009', customer_id: '4', customer_name: 'David Kim', subscription_id: '4', amount: 499, status: 'paid', due_date: '2025-03-01', paid_at: '2025-02-28T11:00:00Z', created_at: '2025-02-28T11:00:00Z' },
  { id: 'INV-010', customer_id: '10', customer_name: 'Thomas Wright', subscription_id: '9', amount: 249, status: 'paid', due_date: '2025-02-25', paid_at: '2025-02-20T07:45:00Z', created_at: '2025-02-20T07:45:00Z' },
  { id: 'INV-011', customer_id: '1', customer_name: 'Sarah Chen', subscription_id: '1', amount: 499, status: 'pending', due_date: '2025-07-01', paid_at: null, created_at: '2025-06-13T10:00:00Z' },
  { id: 'INV-012', customer_id: '6', customer_name: 'Robert Taylor', subscription_id: '6', amount: 1499, status: 'draft', due_date: '2025-07-01', paid_at: null, created_at: '2025-06-14T08:00:00Z' },
];

export const activities: Activity[] = [
  { id: '1', action: 'payment_received', entity_type: 'invoice', entity_id: 'INV-001', description: 'Payment received from Sarah Chen - $499.00', created_at: '2025-06-13T10:00:00Z' },
  { id: '2', action: 'subscription_created', entity_type: 'subscription', entity_id: '11', description: 'New trial subscription for James Wilson - Enterprise', created_at: '2025-06-12T14:30:00Z' },
  { id: '3', action: 'invoice_overdue', entity_type: 'invoice', entity_id: 'INV-006', description: 'Invoice INV-006 for Michael Chang is now overdue', created_at: '2025-06-12T09:15:00Z' },
  { id: '4', action: 'customer_added', entity_type: 'customer', entity_id: '12', description: 'New lead added: Kevin Patel from SyncBase', created_at: '2025-06-11T16:45:00Z' },
  { id: '5', action: 'subscription_suspended', entity_type: 'subscription', entity_id: '12', description: 'Maria Garcia subscription suspended - Business plan', created_at: '2025-06-10T08:20:00Z' },
  { id: '6', action: 'payment_received', entity_type: 'invoice', entity_id: 'INV-005', description: 'Payment received from Robert Taylor - $1,499.00', created_at: '2025-06-09T14:30:00Z' },
  { id: '7', action: 'subscription_created', entity_type: 'subscription', entity_id: '8', description: 'New subscription for Jessica Martinez - Starter plan', created_at: '2025-06-08T10:30:00Z' },
  { id: '8', action: 'customer_churned', entity_type: 'customer', entity_id: '4', description: 'David Kim churned from Acme Corp', created_at: '2025-06-07T15:15:00Z' },
];

export const revenueData: RevenueDataPoint[] = [
  { month: 'Jan', revenue: 12400, customers: 8 },
  { month: 'Feb', revenue: 15800, customers: 10 },
  { month: 'Mar', revenue: 18200, customers: 12 },
  { month: 'Apr', revenue: 21500, customers: 15 },
  { month: 'May', revenue: 24800, customers: 17 },
  { month: 'Jun', revenue: 28300, customers: 19 },
];
