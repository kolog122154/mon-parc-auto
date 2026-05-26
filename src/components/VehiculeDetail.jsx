import { useState } from 'react'
import { pireStatutVehicule, couleurStatut } from '../utils/echeances'
import VehiculeForm from './VehiculeForm'
import EntretienLog from './EntretienLog'
import EcheancesList from './EcheancesList'

export default function VehiculeDetail({
  vehicule, vehicules, setVehicules,
  entretiens, setEntretiens,
  echeances, setEcheances,
  onRetour,
}) {
  const [onglet, setOnglet] = useState('entretiens')
  const [modifierVehicule, setModifierVehicule] = useState(false)

  function sauvegarderVehicule(donnees) {
    setVehicules(vehicules.map(v => v.id === vehicule.id ? { ...vehicule, ...donnees } : v))
    setModifierVehicule(false)
  }

  if (modifierVehicule) {
    return (
      <VehiculeForm
        vehicule={vehicule}
        onSauvegarder={sauvegarderVehicule}
        onAnnuler={() => setModifierVehicule(false)}
      />
    )
  }

  const statut = pireStatutVehicule(echeances, vehicule.mileage)
  const c = couleurStatut(statut)

  return (
    <div>
      {/* En-tête véhicule */}
      <div className="bg-white border-b border-slate-100">
        <div className="flex items-center gap-3 p-4">
          <button onClick={onRetour} className="p-2 -ml-2 text-slate-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          {vehicule.photo ? (
            <img src={vehicule.photo} alt="" className="w-12 h-12 rounded-lg object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6 text-slate-400">
                <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h14l4 4v4a2 2 0 01-2 2h-2" />
                <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
              </svg>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-slate-800 truncate">{vehicule.make} {vehicule.model}</h1>
              <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${c.dot}`} />
            </div>
            <p className="text-sm text-slate-500">
              {vehicule.year && `${vehicule.year} · `}{vehicule.plate}
              {vehicule.mileage && ` · ${Number(vehicule.mileage).toLocaleString('fr-FR')} km`}
            </p>
          </div>
          <button
            onClick={() => setModifierVehicule(true)}
            className="p-2 text-slate-400"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Onglets */}
        <div className="flex border-t border-slate-100">
          {[
            { id: 'entretiens', label: 'Entretiens' },
            { id: 'echeances', label: 'Échéances' },
          ].map(o => (
            <button
              key={o.id}
              onClick={() => setOnglet(o.id)}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                onglet === o.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenu */}
      {onglet === 'entretiens' && (
        <EntretienLog
          vehiculeId={vehicule.id}
          entretiens={entretiens}
          setEntretiens={setEntretiens}
        />
      )}
      {onglet === 'echeances' && (
        <EcheancesList
          vehiculeId={vehicule.id}
          vehicule={vehicule}
          echeances={echeances}
          setEcheances={setEcheances}
        />
      )}
    </div>
  )
}
