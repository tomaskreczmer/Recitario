import { concerts } from '../data/concerts'

export const getAllConcerts = async () => {
  // simulate a delay
  const data = await new Promise(resolve => setTimeout(() => resolve(concerts), 500))

  return data
}
