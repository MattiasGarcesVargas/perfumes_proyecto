import { useEffect, useState } from 'react'
import { fetchCatalog } from '@/services/catalogService'
import type { Perfume } from '@/types/catalog'

export function useCatalog() {
  const [catalog, setCatalog] = useState<Perfume[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const refreshCatalog = async () => {
    const data = await fetchCatalog()
    setCatalog(data.perfumes)
    setCategories(data.categories)
  }
  useEffect(() => { void refreshCatalog().catch(() => undefined) }, [])
  return { catalog, categories, refreshCatalog }
}
