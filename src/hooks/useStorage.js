import { useState, useEffect } from 'react'

function lire(cle, defaut) {
  try {
    const val = localStorage.getItem(cle)
    return val ? JSON.parse(val) : defaut
  } catch {
    return defaut
  }
}

export function useStorage(cle, defaut) {
  const [valeur, setValeur] = useState(() => lire(cle, defaut))

  useEffect(() => {
    localStorage.setItem(cle, JSON.stringify(valeur))
  }, [cle, valeur])

  return [valeur, setValeur]
}
