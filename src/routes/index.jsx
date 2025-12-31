import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout.jsx";
import TaskList from "../pages/TaskList.jsx";
import TaskDetail from "../pages/TaskDetail.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <TaskList /> },
      { path: "/task/:id", element: <TaskDetail /> },
    ],
  },
]);

export default router;
