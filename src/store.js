// import { configureStore } from "@reduxjs/toolkit";
// import myApi from "./apiSlice";

// export const store = configureStore({
// 	reducer: {
// 		[myApi.reducerPath]: myApi.reducer,
// 	},
// 	//myApi rtk query  ko middleware me add karna padega tab kaam karega
// 	// middleware: (getDefaultMiddleware) =>
// 	// 	getDefaultMiddleware().concat(myApi.middleware), //and jo middleware h uske sath apni middelware walo ko concat kar d
// 	middleware: (getDefaultMiddleware) => [
// 		...getDefaultMiddleware(),
// 		myApi.middleware, //and jo middleware h uske sath apni middelware add kar do dono tariike chal jaenge
// 	],
// });

// /*

// [myApi.reducerPath]: myApi.reducer,
// ye [] ka matlab h jo reducerPath me value h woh yaha pe rakhdo

// */

import { configureStore } from "@reduxjs/toolkit";
import myApi from "./apiSlice";

export const store = configureStore({
	reducer: {
		[myApi.reducerPath]: myApi.reducer,
	},

	// middleware: (getDefaultMiddleware) => [
	// 	...getDefaultMiddleware(),
	// 	myApi.middleware,
	// ],

	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(myApi.middleware),
});

/* 


*/
