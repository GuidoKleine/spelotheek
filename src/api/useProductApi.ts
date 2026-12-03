export async function getProduct(categoryId: string, productId: string) {
  // TODO - set category in url e.g. catalogus/:catgegory/:id OR as query parameters catalogus?category=Buiten Speelgoed/id="0"
  return await fetch(
    `http://localhost:8080/catalogus/${categoryId}/${[productId]}`,
  ).then((response) => {
    return response.json().then((data) => {
      return data;
    });
  });
}
