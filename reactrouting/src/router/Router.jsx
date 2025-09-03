import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Aboutus from "../pages/Aboutus";
import Contactus from "../pages/Contactus";
import Layout from "../pages/Layout";
import Post from "../pages/Post";
import PostDetail from "../pages/PostDetail";
import { getProducts } from "../api/product";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        path: "/",
        index: true,
        Component: Home,
      },
      {
        path: "/services",
        Component: Services,
        loader:async () => {
         try {
           const data = await fetch("https://fakestoreapi.com/products");
          const products = await data.json();
          return products;
         } catch (error) {
          return { error: "Failed to load products" };
         }
         
        },
      },
      {
        path: "/aboutus",
        Component: Aboutus,
      },
      {
        path: "/contactus",
        Component: Contactus,
      },
      {
        path: "/posts",
        Component: Post,
      },
      {
        path: "/post/:postId",
        Component: PostDetail,
      },
    ],
  },
]);

// console.log("Router configuration loaded", router);

export default router;
