export async function loadDataProgressively<T>(
  dataLoader: () => Promise<T[]>,
  onChunkLoaded: (chunk: T[]) => void,
  chunkSize: number = 100
) {
  const allData = await dataLoader()
  for (let i = 0; i < allData.length; i += chunkSize) {
    const chunk = allData.slice(i, i + chunkSize)
    onChunkLoaded(chunk)
    await new Promise(resolve => setTimeout(resolve, 0)) // Permitir que el navegador responda
  }
}

