import { User } from '../../types';

export const MOCK_USERS: User[] = [
  {
    id: 'user-admin-1',
    name: 'Administrator',
    email: 'admin@mystore.com',
    role: 'admin'
  },
  {
    id: 'user-cust-1',
    name: 'Sarah Connor',
    email: 'sarah.c@cyberdyne.com',
    role: 'customer'
  },
  {
    id: 'user-cust-2',
    name: 'Bruce Wayne',
    email: 'bruce@waynecorp.com',
    role: 'customer'
  },
  {
    id: 'user-cust-3',
    name: 'Peter Parker',
    email: 'peter.parker@dailybugle.com',
    role: 'customer'
  },
  {
    id: 'user-cust-4',
    name: 'Selina Kyle',
    email: 'selina@gotham.org',
    role: 'customer'
  }
];
