import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, Cart, Product } from "./pages";
import MainLayout from "./layout/MainLayout";
// loader
import { loader as HomeLoader } from "./pages/Home";
function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
          loader: HomeLoader,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
        {
          path: "/product/:id",
          element: <Product />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
