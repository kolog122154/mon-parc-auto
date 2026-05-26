import { calculerStatut, couleurStatut, pireStatutVehicule, formaterDate, formaterKm } from '../utils/echeances'

function BadgeStatut({ statut, label }) {
  const c = couleurStatut(statut)
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${c.bg} ${c.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {label}
    </span>
  )
}

export default function Tableau({ vehicules, echeances, onOuvrirVehicule }) {
  const alertes = echeances
    .filter(e => {
      const v = vehicules.find(v => v.id === e.vehiculeId)
      const s = calculerStatut(e, v?.mileage)
      return s === 'retard' || s === 'bientot'
    })
    .map(e => {
      const v = vehicules.find(v => v.id === e.vehiculeId)
      return { ...e, vehicule: v, statut: calculerStatut(e, v?.mileage) }
    })
    .sort((a, b) => (a.statut === 'retard' ? -1 : 1))

  return (
    <div className="p-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Mon Parc Auto</h1>
        <p className="text-slate-500 text-sm">{vehicules.length} véhicule{vehicules.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Alertes */}
      {alertes.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
            Alertes ({alertes.length})
          </h2>
          <div className="space-y-2">
            {alertes.map(a => (
              <button
                key={a.id}
                onClick={() => onOuvrirVehicule(a.vehiculeId)}
                className="w-full bg-white rounded-xl p-4 flex items-center gap-3 text-left shadow-sm border border-slate-100"
              >
                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${couleurStatut(a.statut).dot}`} />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 text-sm truncate">{a.label}</p>
                  <p className="text-xs text-slate-500">
                    {a.vehicule?.make} {a.vehicule?.model} · {a.vehicule?.plate}
                    {a.dueDate && ` · ${formaterDate(a.dueDate)}`}
                    {a.dueMileage && ` · ${formaterKm(a.dueMileage)}`}
                  </p>
                </div>
                <BadgeStatut statut={a.statut} label={a.statut === 'retard' ? 'En retard' : 'Bientôt'} />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Véhicules */}
      {vehicules.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-16 h-16 mx-auto mb-4 opacity-40">
            <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h14l4 4v4a2 2 0 01-2 2h-2" />
            <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
          </svg>
          <p className="text-lg font-medium">Aucun véhicule</p>
          <p className="text-sm mt-1">Ajoutez votre premier véhicule dans l'onglet Véhicules</p>
        </div>
      ) : (
        <section>
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Véhicules</h2>
          <div className="space-y-3">
            {vehicules.map(v => {
              const vEcheances = echeances.filter(e => e.vehiculeId === v.id)
              const statut = pireStatutVehicule(vEcheances, v.mileage)
              const c = couleurStatut(statut)
              const prochaine = vEcheances
                .filter(e => e.dueDate)
                .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0]

              return (
                <button
                  key={v.id}
                  onClick={() => onOuvrirVehicule(v.id)}
                  className="w-full bg-white rounded-xl p-4 flex gap-3 text-left shadow-sm border border-slate-100"
                >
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
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-slate-800">{v.make} {v.model}</p>
                        <p className="text-sm text-slate-500">{v.year} · {v.plate}</p>
                      </div>
                      <span className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 ${c.dot}`} />
                    </div>
                    <div className="mt-2 flex gap-3 text-xs text-slate-500">
                      {v.mileage && <span>{formaterKm(v.mileage)}</span>}
                      {prochaine && <span>Prochaine : {formaterDate(prochaine.dueDate)}</span>}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
