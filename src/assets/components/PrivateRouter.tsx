import { useState } from "react";
import { Navigate } from "react-router-dom";
import Account from "./Account";

export default function PrivateRouter() {
  const [isLogin] = useState(false);
  return isLogin ? <Account /> : <Navigate to={"/login"} />;
}
