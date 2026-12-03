import { useState, useEffect, useRef } from 'react'

/**
 * `initialValue` may be a function `(saved) => value` that derives the first
 * value from what is saved (`saved` is undefined when nothing is).
 */
function readValue(key, initialValue) {
  const resolve = (saved) =>
    typeof initialValue === 'function' ? initialValue(saved) : saved ?? initialValue

  try {
    const item = window.localStorage.getItem(key)
    return resolve(item ? JSON.parse(item) : undefined)
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error)
    return resolve(undefined)
  }
}

function useLocalStorage(key, initialValue) {
  const initialRef = useRef(initialValue)
  const [storedValue, setStoredValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error)
    }
  }, [key, storedValue])

  // Keep several open tabs (or a phone's installed app and its browser tab) in sync.
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.storageArea !== window.localStorage || event.key !== key) return
      setStoredValue(readValue(key, initialRef.current))
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key])

  return [storedValue, setStoredValue]
}

export default useLocalStorage
