import supabase, { supabaseHeaders, supabaseUrl } from "./supabase";

export async function insertOrders(orders) {
  const headers = await supabaseHeaders();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("User not logged in");
  const userId = session.user.id;
  const orderData = {
    ...orders,
    userId: userId,
  };
  const res = await fetch(`${supabaseUrl}/rest/v1/orders`, {
    method: "POST",
    headers: {
      ...headers,
      Prefer: "return=representation",
    },
    body: JSON.stringify(orderData),
  });

  if (!res.ok) throw new Error("insert orders failed");
  return await res.json();
}

export async function getOrders() {
  const headers = await supabaseHeaders();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) throw new Error("User not logged in");
  const userId = session.user.id;
  const res = await fetch(
    `${supabaseUrl}/rest/v1/orders?userId=eq.${userId}&select=*`,
    {
      headers: { ...headers },
    }
  );
  if (!res.ok) {
    console.error(res.text);
    throw new Error("could not Post Orders");
  }
  const data = await res.json();
  return data;
}
export async function insertOrderDetails(orderDetails) {
  const headers = await supabaseHeaders();

  const res = await fetch(`${supabaseUrl}/rest/v1/orderItem`, {
    method: "POST",
    headers: {
      ...headers,
    },
    body: JSON.stringify(orderDetails),
  });
  if (!res.ok) throw new Error("insert orders failed");
  return;
}
export async function getOrderDetails(orderId) {
  const headers = await supabaseHeaders();

  const res = await fetch(
    `${supabaseUrl}/rest/v1/orderItem?orderId=eq.${orderId}&select=*`,
    {
      headers: { ...headers },
    }
  );
  if (!res.ok) {
    console.error(res.text);
    throw new Error("could not Post Orders");
  }
  const data = await res.json();
  return data;
}
