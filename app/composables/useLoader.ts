/**
 * Full-screen loading overlay — replaces Angular's LoaderService.
 */
export const useLoader = () => {
  const isLoading = useState<boolean>('loader-visible', () => false)

  const display = (show: boolean) => (isLoading.value = show)

  return { isLoading, display }
}
