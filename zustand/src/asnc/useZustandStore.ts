import { create } from "zustand";
import { getUsers, createUser, updateUser, removeUser } from "./userApi";

export type User = {
  id: number;
  name: string;
  age: number;
};

interface ZustandStore {
  users: User[];
  loading: boolean;

  fetchUsers: () => Promise<void>;
  addUser: (user: User) => Promise<void>;
  deleteUser: (id: number) => Promise<void>;
  editUser: (updated: User) => Promise<void>;
}

const useZustandStore = create<ZustandStore>((set) => ({
  users: [],
  loading: false,

  fetchUsers: async () => {
    set({ loading: true });

    try {
      const data = await getUsers();
      set({ users: data });
    } catch (error) {
      console.log(error);
    } finally {
      set({ loading: false });
    }
  },

  addUser: async (user) => {
    try {
      const data = await createUser({
        name: user.name,
        age: user.age,
      });

      set((state) => ({
        users: [...state.users, data],
      }));
    } catch (error) {
      console.log(error);
    }
  },

  deleteUser: async (id) => {
    try {
      await removeUser(id);

      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
      }));
    } catch (error) {
      console.log(error);
    }
  },

  editUser: async (updated) => {
    try {
      const data = await updateUser(updated);

      set((state) => ({
        users: state.users.map((u) => (u.id === data.id ? data : u)),
      }));
    } catch (error) {
      console.log(error);
    }
  },
}));

export default useZustandStore;
