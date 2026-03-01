import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import Home from "./Home.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import "./index.css";
import { ApiProvider } from "@reduxjs/toolkit/query/react";
// import myApi from "./apiSlice.js";

const router = createBrowserRouter([
	{
		//~3wrap the App with ApiProvider
		path: "/",
		element: <App />,
		children: [
			{
				path: "/",
				element: <Home />,
			},
			{
				path: "/contact",
				element: <p>Contact Us</p>,
			},
		],
	},
]);

// ReactDOM.createRoot(document.getElementById("root")).render(
// 	<ApiProvider api={myApi}>
// 		<RouterProvider router={router} />
// 	</ApiProvider>
// );
import { Provider } from "react-redux";
import { store } from "./store";

ReactDOM.createRoot(document.getElementById("root")).render(
	<Provider store={store}>
		<RouterProvider router={router} />
	</Provider>
);
