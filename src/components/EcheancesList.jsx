import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { calculerStatut, couleurStatut, formaterDate, formaterKm } from '../utils/echeances'
import EcheanceForm from './EcheanceForm'

function BadgeStatut({ statut }) {
  const c = couleurStatut(statut)
  const labels = { retard: 'En retard', bientot: 'Bientôt', ok: 'OK' }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {labels[statut]}
    </span>
  )
}

export default function EcheancesList({ vehiculeId, vehicule, echeances, setEcheances }) {
  const [afficherForm, setAfficherForm] = useState(false)
  const [echeanceEdit, setEcheanceEdit] = useState(null)

  function sauvegarder(donnees) {
    if (echeanceEdit) {
      setEcheances(prev => prev.map(e =>
        e.id === echeanceEdit.id ? { ...echeanceEdit, ...donnees } : e
      ))
    } else {
      setEcheances(prev => [...prev, { id: uuidv4(), vehiculeId, ...donnees }])
    }
    setAfficherForm(false)
    setEcheanceEdit(null)
  }

  function supprimer(id) {
    if (confirm('Supprimer cette échéance ?')) {
      setEcheances(prev => prev.filter(e => e.id !== id))
    }
  }

  const tries = [...echeances].sort((a, b) => {
    const sA = calculerStatut(a, vehicule.mileage)
    const sB = calculerStatut(b, vehicule.mileage)
    const ordre = { retard: 0, bientot: 1, ok: 2 }
    return ordre[sA] - ordre[sB]
  })

  if (afficherForm) {
    return (
      <EcheanceForm
        echeance={echeanceEdit}
        onSauvegarder={sauvegarder}
        onAnnuler={() => { setAfficherForm(false); setEcheanceEdit(null) }}
      />
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-700">Échéances</h2>
        <button
          onClick={() => setAfficherForm(true)}
          className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium flex items-center gap-1.5"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Ajouter
        </button>
      </div>

      {tries.length === 0 ? (
        <div className="text-center py-12 text-slate-400">
          <p className="font-medium">Aucune échéance</p>
          <p className="text-sm mt-1">Ajoutez le contrôle technique, la vidange...</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tries.map(e => {
            const statut = calculerStatut(e, vehicule.mileage)
            return (
              <div key={e.id} className="bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-slate-800">{e.label}</p>
                    <BadgeStatut statut={statut} />
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-500">
                    {e.dueDate && <span>Date : {formaterDate(e.dueDate)}</span>}
                    {e.dueMileage && <span>Kilométrage : {formaterKm(e.dueMileage)}</span>}
                    {e.intervalMonths && <span>Tous les {e.intervalMonths} mois</span>}
                    {e.intervalKm && <span>Tous les {Number(e.intervalKm).toLocaleString('fr-FR')} km</span>}
                  </div>
                </div>
                <div className="flex border-t border-slate-100">
                  <button
                    onClick={() => { setEcheanceEdit(e); setAfficherForm(true) }}
                    className="flex-1 py-2 text-sm text-blue-600 font-medium"
                  >
                    Modifier
                  </button>
                  <div className="w-px bg-slate-100" />
                  <button
                    onClick={() => supprimer(e.id)}
                    className="flex-1 py-2 text-sm text-red-500 font-medium"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
