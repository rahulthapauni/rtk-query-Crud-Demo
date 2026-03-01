import { useEffect, useState } from "react";
import Task from "./TaskItem";
import { Link } from "react-router-dom";
import {
	useAddTaskMutation,
	useDeleteTaskMutation,
	useGetTaskQuery,
	useUpdateTaskMutation,
} from "./apiSlice.js";

export default function Home() {
	// const [tasksList, setTasksList] = useState([]);
	const [newTask, setNewTask] = useState("");

	//ye Rtk de dega
	// const [isLoading, setIsLoading] = useState(false);
	// const [isError, setIsError] = useState(false);
	// const [error, setError] = useState(null);

	const BASE_URL = "http://localhost:3000";
	///behind the scene rtk query caching karta h

	const {
		data: tasksList,
		isLoading,
		isError,
		error,
		refetch,
		isFetching,
	} = useGetTaskQuery();

	const [addTask] = useAddTaskMutation();

	const [updateTask] = useUpdateTaskMutation();
	const [deleteTask] = useDeleteTaskMutation();

	return (
		<div className="flex h-screen flex-grow items-start justify-center bg-gray-900 p-4">
			<div className="task-app w-full max-w-md rounded-lg bg-gray-800 px-6 pb-2 pt-6 text-gray-200 shadow-lg">
				<div className="mb-6 flex items-center">
					<svg
						className="h-8 w-8 stroke-current text-indigo-700"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
						/>
					</svg>
					<h4 className="ml-3 text-lg font-semibold">My Tasks</h4>
				</div>
				<form
					onSubmit={async (e) => {
						e.preventDefault();
						const task = {
							value: newTask,
							completed: false,
						};
						try {
							await addTask(task).unwrap();
							setNewTask("");
						} catch (err) {
							console.error("Add failed:", err);
						}
					}}
					className="my-2 flex h-8 w-full items-center rounded border-2 border-solid border-gray-700 px-2 text-sm font-medium"
				>
					<svg
						className="h-5 w-5 fill-current text-gray-400"
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M12 6v6m0 0v6m0-6h6m-6 0H6"
						/>
					</svg>
					<input
						className="ml-4 h-8 w-full flex-grow bg-transparent font-medium focus:outline-none"
						type="text"
						placeholder="Add a new task"
						onChange={(e) => setNewTask(e.target.value)}
						value={newTask}
						required
					/>
					<button className="text-indigo-400">Add</button>
				</form>
				<div className="tasks-container overflow-auto">
					{isLoading ? (
						<p className="text-center">Loading...</p>
					) : isError ? (
						<p className="text-center">
							{error.message || "Something went wrong"}
						</p>
					) : (
						// //hook wali array reverse nahi hogi isliye new array create karke reverse kar rhe h
						// [...tasksList].reverse().map((task) => (
						//using transformResponse for reversing the data
						tasksList?.map((task) => (
							<Task
								key={task.id}
								task={task}
								updateTask={updateTask}
								deleteTask={deleteTask}
							/>
						))
					)}
					{isFetching && (
						<p className="text-center text-sm text-gray-400">Updating...</p>
					)}
				</div>
			</div>
			<Link
				to="contact"
				className="text-gray-800 hover:text-gray-400 absolute"
			>
				Contact
			</Link>
		</div>
	);
}
