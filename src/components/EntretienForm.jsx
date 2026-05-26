import { useState } from 'react'

const TYPES = [
  { id: 'vidange', label: 'Vidange' },
  { id: 'pneus', label: 'Pneus' },
  { id: 'freins', label: 'Freins' },
  { id: 'courroie', label: 'Courroie' },
  { id: 'batterie', label: 'Batterie' },
  { id: 'carrosserie', label: 'Carrosserie' },
  { id: 'autre', label: 'Autre' },
]

export default function EntretienForm({ entretien, onSauvegarder, onAnnuler }) {
  const [form, setForm] = useState({
    date: entretien?.date ?? new Date().toISOString().split('T')[0],
    mileage: entretien?.mileage ?? '',
    type: entretien?.type ?? 'vidange',
    cost: entretien?.cost ?? '',
    notes: entretien?.notes ?? '',
  })

  function changer(champ, val) {
    setForm(f => ({ ...f, [champ]: val }))
  }

  function soumettre(e) {
    e.preventDefault()
    onSauvegarder({
      ...form,
      mileage: form.mileage ? Number(form.mileage) : null,
      cost: form.cost !== '' ? Number(form.cost) : null,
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
          {entretien ? 'Modifier l\'entretien' : 'Nouvel entretien'}
        </h1>
      </div>

      <form onSubmit={soumettre} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
          <div className="grid grid-cols-3 gap-2">
            {TYPES.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => changer('type', t.id)}
                className={`py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
                  form.type === t.id
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date *</label>
            <input
              type="date"
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.date}
              onChange={e => changer('date', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Kilométrage</label>
            <input
              type="number"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="45 000"
              value={form.mileage}
              onChange={e => changer('mileage', e.target.value)}
              min="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Coût (€)</label>
          <input
            type="number"
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="0"
            value={form.cost}
            onChange={e => changer('cost', e.target.value)}
            min="0"
            step="0.01"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
          <textarea
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Remarques, références..."
            rows={3}
            value={form.notes}
            onChange={e => changer('notes', e.target.value)}
          />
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
