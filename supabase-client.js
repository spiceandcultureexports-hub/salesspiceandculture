/*
 * Supabase browser client starter.
 * Include Supabase JS v2 before this file, then replace the placeholders below.
 * Never put a service_role / secret key in browser code.
 *
 * In HTML:
 * <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
 * <script src="./supabase-client.js"></script>
 */
const SUPABASE_URL = "PASTE_YOUR_PROJECT_URL_HERE";
const SUPABASE_ANON_KEY = "PASTE_YOUR_PUBLISHABLE_OR_ANON_KEY_HERE";

if (!window.supabase) {
  throw new Error("Supabase JS library was not loaded. Add the Supabase JS v2 script first.");
}
if (SUPABASE_URL.includes("PASTE_") || SUPABASE_ANON_KEY.includes("PASTE_")) {
  console.warn("Set SUPABASE_URL and SUPABASE_ANON_KEY in supabase-client.js before using the CRM.");
}

window.crmSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/** Sign in with an account created by the administrator in Supabase. */
window.crmSignIn = async function (email, password) {
  const { data, error } = await window.crmSupabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

/** Sign out the current user. */
window.crmSignOut = async function () {
  const { error } = await window.crmSupabase.auth.signOut();
  if (error) throw error;
};

/** Return the current session user, or null. */
window.crmGetUser = async function () {
  const { data, error } = await window.crmSupabase.auth.getUser();
  if (error) throw error;
  return data.user;
};

/** Read customers, newest first. */
window.crmListCustomers = async function () {
  const { data, error } = await window.crmSupabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
};

/** Add a customer. Pass an object matching the customers table columns. */
window.crmAddCustomer = async function (customer) {
  const { data, error } = await window.crmSupabase
    .from("customers")
    .insert(customer)
    .select()
    .single();
  if (error) throw error;
  return data;
};

/** Update a customer by UUID. */
window.crmUpdateCustomer = async function (id, changes) {
  const { data, error } = await window.crmSupabase
    .from("customers")
    .update(changes)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

/** Delete a customer by UUID. Related purchases/follow-ups cascade-delete. */
window.crmDeleteCustomer = async function (id) {
  const { error } = await window.crmSupabase.from("customers").delete().eq("id", id);
  if (error) throw error;
};

/** Read purchases for one customer. */
window.crmListPurchases = async function (customerId) {
  const { data, error } = await window.crmSupabase
    .from("purchases")
    .select("*")
    .eq("customer_id", customerId)
    .order("purchase_date", { ascending: false });
  if (error) throw error;
  return data;
};

/** Add a purchase/order. */
window.crmAddPurchase = async function (purchase) {
  const { data, error } = await window.crmSupabase
    .from("purchases")
    .insert(purchase)
    .select()
    .single();
  if (error) throw error;
  return data;
};

/** Update purchase/payment status. Example: crmUpdatePaymentStatus(id, "Paid") */
window.crmUpdatePaymentStatus = async function (purchaseId, paymentStatus) {
  const allowed = ["Pending", "Partially Paid", "Paid", "Overdue", "Cancelled"];
  if (!allowed.includes(paymentStatus)) throw new Error("Invalid payment status.");
  const { data, error } = await window.crmSupabase
    .from("purchases")
    .update({ payment_status: paymentStatus })
    .eq("id", purchaseId)
    .select()
    .single();
  if (error) throw error;
  return data;
};

/** Read follow-ups for one customer. */
window.crmListFollowUps = async function (customerId) {
  const { data, error } = await window.crmSupabase
    .from("follow_ups")
    .select("*")
    .eq("customer_id", customerId)
    .order("due_at", { ascending: true });
  if (error) throw error;
  return data;
};

/** Add a follow-up. */
window.crmAddFollowUp = async function (followUp) {
  const { data, error } = await window.crmSupabase
    .from("follow_ups")
    .insert(followUp)
    .select()
    .single();
  if (error) throw error;
  return data;
};
