export default async function shoppingItemsLoader() {
  const response = await fetch(
    "https://api.escuelajs.co/api/v1/products?categorySlug=furniture&offset=0&limit=7"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch IP");
  }
  const data = await response.json();

  return data;
}
