import axios from "axios";
import type { User } from "./useZustandStore";

const API = "https://6a2d4abf2edd4cb330d0fb42.mockapi.io/user";

export const getUsers = async () => {
  const { data } = await axios.get<User[]>(API);
  return data;
};

export const createUser = async (user: Omit<User, "id">) => {
  const { data } = await axios.post<User>(API, user);
  return data;
};

export const updateUser = async (user: User) => {
  const { data } = await axios.put<User>(`${API}/${user.id}`, user);
  return data;
};

export const removeUser = async (id: number) => {
  await axios.delete(`${API}/${id}`);
};
