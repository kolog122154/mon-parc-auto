export function calculerStatut(echeance, kilometrageVehicule) {
  const maintenant = new Date()
  let enRetard = false
  let bientot = false

  if (echeance.dueDate) {
    const date = new Date(echeance.dueDate)
    const diffMs = date - maintenant
    if (diffMs < 0) enRetard = true
    else if (diffMs < 30 * 24 * 60 * 60 * 1000) bientot = true
  }

  if (echeance.dueMileage && kilometrageVehicule != null) {
    const diffKm = echeance.dueMileage - kilometrageVehicule
    if (diffKm <= 0) enRetard = true
    else if (diffKm < 500) bientot = true
  }

  if (enRetard) return 'retard'
  if (bientot) return 'bientot'
  return 'ok'
}

export function couleurStatut(statut) {
  if (statut === 'retard') return { bg: 'bg-red-100', text: 'text-red-700', badge: 'bg-red-500', dot: 'bg-red-500' }
  if (statut === 'bientot') return { bg: 'bg-orange-100', text: 'text-orange-700', badge: 'bg-orange-500', dot: 'bg-orange-400' }
  return { bg: 'bg-green-100', text: 'text-green-700', badge: 'bg-green-500', dot: 'bg-green-400' }
}

export function pireStatutVehicule(echeances, kilometrage) {
  if (!echeances.length) return 'ok'
  const statuts = echeances.map(e => calculerStatut(e, kilometrage))
  if (statuts.includes('retard')) return 'retard'
  if (statuts.includes('bientot')) return 'bientot'
  return 'ok'
}

export function formaterDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('fr-FR')
}

export function formaterKm(km) {
  if (km == null) return '—'
  return `${Number(km).toLocaleString('fr-FR')} km`
}
