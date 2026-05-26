import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import VehiculeForm from './VehiculeForm'

export default function VehiculeList({ vehicules, setVehicules, onOuvrirVehicule }) {
  const [afficherForm, setAfficherForm] = useState(false)
  const [vehiculeEdit, setVehiculeEdit] = useState(null)

  function sauvegarder(donnees) {
    if (vehiculeEdit) {
      setVehicules(vehicules.map(v => v.id === vehiculeEdit.id ? { ...vehiculeEdit, ...donnees } : v))
    } else {
      setVehicules([...vehicules, { id: uuidv4(), ...donnees }])
    }
    setAfficherForm(false)
    setVehiculeEdit(null)
  }

  function supprimer(id) {
    if (confirm('Supprimer ce véhicule ?')) {
      setVehicules(vehicules.filter(v => v.id !== id))
    }
  }

  function modifier(v) {
    setVehiculeEdit(v)
    setAfficherForm(true)
  }

  if (afficherForm) {
    return (
      <VehiculeForm
        vehicule={vehiculeEdit}
        onSauvegarder={sauvegarder}
        onAnnuler={() => { setAfficherForm(false); setVehiculeEdit(null) }}
      />
    )
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Véhicules</h1>
        <button
          onClick={() => setAfficherForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Ajouter
        </button>
      </div>

      {vehicules.length === 0 ? (
        <div className="text-center py-20 text-slate-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 mx-auto mb-4 opacity-40">
            <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h14l4 4v4a2 2 0 01-2 2h-2" />
            <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
          </svg>
          <p className="font-medium">Aucun véhicule</p>
          <p className="text-sm mt-1">Appuyez sur Ajouter pour commencer</p>
        </div>
      ) : (
        <div className="space-y-3">
          {vehicules.map(v => (
            <div key={v.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
              <button className="w-full flex gap-3 p-4 text-left" onClick={() => onOuvrirVehicule(v.id)}>
                {v.photo ? (
                  <img src={v.photo} alt="" className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-slate-300">
                      <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h14l4 4v4a2 2 0 01-2 2h-2" />
                      <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
                    </svg>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800">{v.make} {v.model}</p>
                  <p className="text-sm text-slate-500">{v.year} · {v.plate}</p>
                  {v.mileage && (
                    <p className="text-sm text-slate-500 mt-1">{Number(v.mileage).toLocaleString('fr-FR')} km</p>
                  )}
                </div>
              </button>
              <div className="flex border-t border-slate-100">
                <button
                  onClick={() => modifier(v)}
                  className="flex-1 py-2.5 text-sm text-blue-600 font-medium flex items-center justify-center gap-1.5"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  Modifier
                </button>
                <div className="w-px bg-slate-100" />
                <button
                  onClick={() => supprimer(v.id)}
                  className="flex-1 py-2.5 text-sm text-red-500 font-medium flex items-center justify-center gap-1.5"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                    <path d="M10 11v6M14 11v6" />
                    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                  </svg>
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
