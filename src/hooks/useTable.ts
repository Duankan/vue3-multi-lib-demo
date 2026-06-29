import { ref } from 'vue'
export function useTable() {
  const page = ref(1)
  const pageSize = ref(10)
  const setPage = (n: number) => page.value = n
  return { page, pageSize, setPage }
}