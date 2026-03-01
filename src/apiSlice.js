//~1 create slice data+reducer+action
//! ye dekh lena last me react se hi import ho
import {
	ApiProvider,
	createApi,
	fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

//ye fucntion ek option object leta h
//chnage the mock api to valid backendurl
const bUrl = "https://lsdkfjsdlkj.mockapi.io";
//~2 createApi and endpoints
const myApi = createApi({
	reducerPath: "Mera api",
	baseQuery: fetchBaseQuery({ baseUrl: bUrl }),

	//-1
	tagTypes: ["Tasks"],
	//define endpoints
	endpoints: (builder) => ({
		getTask: builder.query({
			query: () => "/tasks",
			//ye ek method leta h to peform action
			transformResponse: (tasks) => [...tasks].reverse(),
			//-2
			providesTags: ["Tasks"],
		}),
		addTask: builder.mutation({
			query: (task) => ({
				url: "/tasks",
				method: "POST",
				body: task,
			}),
			//- 3
			invalidatesTags: ["Tasks"],

			//optimistic add
			async onQueryStarted(task, { dispatch, queryFulfilled }) {
				//ye 2 chize milti h task and obj

				//jaise hi query fire ho do this
				const patchResult = dispatch(
					myApi.util.updateQueryData("getTask", undefined, (draft) => {
						draft.unshift({ id: crypto.randomUUID(), ...task });
					})
				);
				try {
					//agar fullfileed h toh thik h error aya toh undo kar dena
					await queryFulfilled;
				} catch {
					patchResult.undo();
				}
			},
		}),
		//updateTask
		updateTask: builder.mutation({
			query: ({ id, ...updatedTask }) => ({
				url: `/tasks/${id}`,
				method: "PUT",
				body: updatedTask,
			}),
			invalidatesTags: ["Tasks"],
			async onQueryStarted(
				{ id, ...updatedTask },
				{ dispatch, queryFulfilled }
			) {
				const patchResult = dispatch(
					myApi.util.updateQueryData("getTask", undefined, (taskList) => {
						//find the task and add completed to it
						const taskIndex = taskList.findIndex((el) => el.id === id);
						taskList[taskIndex] = { ...taskList[taskIndex], ...updatedTask }; //task ke andar id and completed wala hoga
					})
				);

				try {
					//agar fullfileed h toh thik h error aya toh undo kar dena
					await queryFulfilled;
				} catch {
					patchResult.undo();
				}
			},
		}),
		//deleteTask
		deleteTask: builder.mutation({
			query: (id) => ({
				url: `/tasks/${id}`,
				method: "delete",
			}),
			invalidatesTags: ["Tasks"],

			async onQueryStarted(id, { dispatch, queryFulfilled }) {
				const patchResult = dispatch(
					myApi.util.updateQueryData("getTask", undefined, (taskList) => {
						const taskIndex = taskList.findIndex((el) => el.id === id);
						taskList.splice(taskIndex, 1); //splice means delete
					})
				);
				try {
					//agar fullfileed h toh thik h error aya toh undo kar dena
					await queryFulfilled;
				} catch {
					patchResult.undo();
				}
			},
		}),
	}),
});

//ye ek hook create karta h and use and Query add kardeta h name me
export default myApi;
//har ek end point name ek hook create karega
export const {
	useGetTaskQuery,
	useAddTaskMutation,
	useUpdateTaskMutation,
	useDeleteTaskMutation,
} = myApi;
