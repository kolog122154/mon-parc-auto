import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import EntretienForm from './EntretienForm'
import { formaterDate, formaterKm } from '../utils/echeances'

const TYPES_ENTRETIEN = {
  vidange: 'Vidange',
  pneus: 'Pneus',
  freins: 'Freins',
  courroie: 'Courroie',
  batterie: 'Batterie',
  carrosserie: 'Carrosserie',
  autre: 'Autre',
}

export default function EntretienLog({ vehiculeId, entretiens, setEntretiens }) {
  const [afficherForm, setAfficherForm] = useState(false)
  const [entretienEdit, setEntretienEdit] = useState(null)

  function sauvegarder(donnees) {
    if (entretienEdit) {
      setEntretiens(prev => prev.map(e =>
        e.id === entretienEdit.id ? { ...entretienEdit, ...donnees } : e
      ))
    } else {
      setEntretiens(prev => [...prev, { id: uuidv4(), vehiculeId, ...donnees }])
    }
    setAfficherForm(false)
    setEntretienEdit(null)
  }

  function supprimer(id) {
    if (confirm('Supprimer cet entretien ?')) {
      setEntretiens(prev => prev.filter(e => e.id !== id))
    }
  }

  const tries = [...entretiens].sort((a, b) => new Date(b.date) - new Date(a.date))

  if (afficherForm) {
    return (
      <EntretienForm
        entretien={entretienEdit}
        onSauvegarder={sauvegarder}
        onAnnuler={() => { setAfficherForm(false); setEntretienEdit(null) }}
      />
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-slate-700">Entretiens</h2>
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
          <p className="font-medium">Aucun entretien enregistré</p>
          <p className="text-sm mt-1">Appuyez sur Ajouter pour saisir le premier</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tries.map(e => (
            <div key={e.id} className="bg-white rounded-xl shadow-sm border border-slate-100">
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{TYPES_ENTRETIEN[e.type] ?? e.type}</p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {formaterDate(e.date)}{e.mileage ? ` · ${formaterKm(e.mileage)}` : ''}
                    </p>
                  </div>
                  {e.cost != null && e.cost !== '' && (
                    <span className="text-sm font-semibold text-slate-700">{Number(e.cost).toLocaleString('fr-FR')} €</span>
                  )}
                </div>
                {e.notes && (
                  <p className="text-sm text-slate-500 mt-2 italic">{e.notes}</p>
                )}
              </div>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => { setEntretienEdit(e); setAfficherForm(true) }}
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
          ))}
        </div>
      )}
    </div>
  )
}
