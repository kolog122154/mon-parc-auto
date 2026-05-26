import { useState } from 'react'

const PRESETS = [
  { label: 'Contrôle technique', intervalMonths: 24 },
  { label: 'Vidange', intervalMonths: 12 },
  { label: 'Assurance', intervalMonths: 12 },
  { label: 'Vignette Crit\'Air', intervalMonths: null },
  { label: 'Pneus', intervalKm: 40000 },
  { label: 'Courroie', intervalKm: 60000 },
]

export default function EcheanceForm({ echeance, onSauvegarder, onAnnuler }) {
  const [form, setForm] = useState({
    label: echeance?.label ?? '',
    dueDate: echeance?.dueDate ?? '',
    dueMileage: echeance?.dueMileage ?? '',
    intervalMonths: echeance?.intervalMonths ?? '',
    intervalKm: echeance?.intervalKm ?? '',
  })

  function changer(champ, val) {
    setForm(f => ({ ...f, [champ]: val }))
  }

  function appliquerPreset(preset) {
    setForm(f => ({
      ...f,
      label: preset.label,
      intervalMonths: preset.intervalMonths ?? '',
      intervalKm: preset.intervalKm ?? '',
    }))
  }

  function soumettre(e) {
    e.preventDefault()
    if (!form.label) return
    onSauvegarder({
      label: form.label,
      dueDate: form.dueDate || null,
      dueMileage: form.dueMileage ? Number(form.dueMileage) : null,
      intervalMonths: form.intervalMonths ? Number(form.intervalMonths) : null,
      intervalKm: form.intervalKm ? Number(form.intervalKm) : null,
    })
  }

  return (
    <div className="p-4">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onAnnuler} className="p-2 -ml-2 text-slate-500">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-slate-800">
          {echeance ? 'Modifier l\'échéance' : 'Nouvelle échéance'}
        </h1>
      </div>

      <form onSubmit={soumettre} className="space-y-5">
        {/* Raccourcis */}
        {!echeance && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">Raccourcis</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map(p => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => appliquerPreset(p)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Libellé *</label>
          <input
            required
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex : Contrôle technique"
            value={form.label}
            onChange={e => changer('label', e.target.value)}
          />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-700">Échéance</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Date limite</label>
              <input
                type="date"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={form.dueDate}
                onChange={e => changer('dueDate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Kilométrage limite</label>
              <input
                type="number"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="60 000"
                value={form.dueMileage}
                onChange={e => changer('dueMileage', e.target.value)}
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-700">Récurrence (optionnel)</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-500 mb-1">Tous les X mois</label>
              <input
                type="number"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="12"
                value={form.intervalMonths}
                onChange={e => changer('intervalMonths', e.target.value)}
                min="1"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-500 mb-1">Tous les X km</label>
              <input
                type="number"
                className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="10 000"
                value={form.intervalKm}
                onChange={e => changer('intervalKm', e.target.value)}
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onAnnuler}
            className="flex-1 py-3 border border-slate-200 rounded-xl text-slate-600 font-medium"
          >
            Annuler
          </button>
          <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  )
}
