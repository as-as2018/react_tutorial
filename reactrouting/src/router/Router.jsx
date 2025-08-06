import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Aboutus from "../pages/Aboutus";
import Contactus from "../pages/Contactus";
import Layout from "../pages/Layout";
import Post from "../pages/Post";
import PostDetail from "../pages/PostDetail";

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