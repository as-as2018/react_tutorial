export const getProducts = async () => {
          const response = await fetch("https://fakestoreapi.com/products");
          const data = await response.json();
          console.log("Services loader data:", data);
          return data;
        }
