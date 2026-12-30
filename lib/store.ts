// Simple in-memory store. Replace with Prisma + Postgres for production.
export type Customer = { id: string; name: string; phone: string; address: string };
export type Job = { id: string; customerId: string; service: string; status: string; scheduledAt: string };

let customers: Customer[] = [];
let jobs: Job[] = [];

export function getCustomers() { return customers; }
export function addCustomer(c: Omit<Customer, "id">) {
  const customer = { ...c, id: crypto.randomUUID() };
  customers.push(customer);
  return customer;
}

export function getJobs() { return jobs; }
export function addJob(j: Omit<Job, "id">) {
  const job = { ...j, id: crypto.randomUUID() };
  jobs.push(job);
  return job;
}
