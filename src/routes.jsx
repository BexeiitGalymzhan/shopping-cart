import App from "./App.jsx";
import ShopPage from "./components/ShopPage/ShopPage.jsx";
import MainPage from "./components/MainPage/MainPage.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";
import shoppingItemsLoader from "./components/ShopPage/shopPageLoader.jsx";
import CartPage from "./components/CartPage/CartPage.jsx";

const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <MainPage /> },
      {
        path: "shop",
        element: <ShopPage />,
        loader: shoppingItemsLoader,
      },
      {
        path: "shop/:id",
        element: <ShopPage />,
        loader: shoppingItemsLoader,
      },
      { path: "cart", element: <CartPage /> },
    ],
  },
];

export default routes;
