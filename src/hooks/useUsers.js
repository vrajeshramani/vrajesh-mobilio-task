import { useAsync } from "./useAsync";
import { fetchUsers } from "../api/userService";

export function useUsers(enabled = true) {
  const { data, loading, error } = useAsync(fetchUsers, [], { immediate: enabled });

  return {
    
    users: data || [],
    loading,
    error,
  };
}
