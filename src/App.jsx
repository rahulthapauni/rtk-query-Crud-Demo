import { Outlet } from "react-router-dom";

// export default function App() {
// 	return <Outlet />;
// }

import { useEffect } from "react";

export default function App() {
	useEffect(() => {
		console.log("App Mounted");

		return () => {
			console.log("App Unmounted");
		};
	}, []);

	return <Outlet />;
}
