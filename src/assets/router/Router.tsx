import { createBrowserRouter } from "react-router-dom";
import ProductDetail from "../components/ProductDetail";
import Student01 from "../components/Student01";
import Student02 from "../components/Student02";
import PrivateRouter from "../components/PrivateRouter";
import Account from "../components/Account";
import Login from "../components/Login";
import Teams from "../components/Teams";
import TeamsIndex from "../components/TeamsIndex";
import Team from "../components/Team";

export const router = createBrowserRouter([
  { path: "/product-detail/:id", element: <ProductDetail /> },
  { path: "/student/:name", element: <Student01 /> },
  { path: "/student", element: <Student02 /> },
  { path: "/private", element: <PrivateRouter /> },
  { path: "/login", element: <Login /> },
  { path: "/account", element: <Account /> },
  {
    path: "/teams",
    element: <Teams />,
    children: [
      { index: true, element: <TeamsIndex /> },
      { path: ":teamId", element: <Team /> },
    ],
  },
]);
