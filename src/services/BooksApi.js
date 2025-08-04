import { supabaseHeaders, supabaseUrl, supabaseHeader } from "./supabase";
//VE1jf6EvO23QDNgf
//https://heeczxpbnxgncividbwr.supabase.co/rest/v1/books
export async function getBooks() {
  const res = await fetch(
    `${supabaseUrl}/rest/v1/books?select=*`,
    {
      headers: {
        ...supabaseHeader,
      },
    }
  );
  if (!res.ok) throw new Error("could not books loaded");
  const data = await res.json();
  return data;
}

export async function getBooksDetail(id) {
  const res = await fetch(`${supabaseUrl}/rest/v1/books?id=eq.${id}&select=*`, {
    headers: {
      ...supabaseHeader,
    },
  });
  if (!res.ok) throw new Error("could not books loaded");
  const data = await res.json();
  return data[0];
}

//
export async function insertBooks(array) {
  const res = await fetch(`${supabaseUrl}/rest/v1/books`, {
    method: "POST",
    headers:supabaseHeader,
    body: JSON.stringify(array),
  });
  if (!res.ok) throw new Error("could not uploaded books");
  const books = await res.json();
  return books;
}
