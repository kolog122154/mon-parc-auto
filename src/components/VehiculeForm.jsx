import { useState } from 'react'

export default function VehiculeForm({ vehicule, onSauvegarder, onAnnuler }) {
  const [form, setForm] = useState({
    make: vehicule?.make ?? '',
    model: vehicule?.model ?? '',
    year: vehicule?.year ?? '',
    plate: vehicule?.plate ?? '',
    mileage: vehicule?.mileage ?? '',
    photo: vehicule?.photo ?? '',
  })

  function changer(champ, val) {
    setForm(f => ({ ...f, [champ]: val }))
  }

  function gererPhoto(e) {
    const fichier = e.target.files[0]
    if (!fichier) return
    if (fichier.size > 2 * 1024 * 1024) {
      alert('Photo trop grande (max 2 Mo)')
      return
    }
    const reader = new FileReader()
    reader.onload = ev => changer('photo', ev.target.result)
    reader.readAsDataURL(fichier)
  }

  function soumettre(e) {
    e.preventDefault()
    if (!form.make || !form.model) return
    onSauvegarder({
      ...form,
      year: form.year ? Number(form.year) : null,
      mileage: form.mileage ? Number(form.mileage) : null,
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
          {vehicule ? 'Modifier le véhicule' : 'Nouveau véhicule'}
        </h1>
      </div>

      <form onSubmit={soumettre} className="space-y-4">
        {/* Photo */}
        <div className="flex flex-col items-center gap-3">
          {form.photo ? (
            <img src={form.photo} alt="" className="w-32 h-32 rounded-xl object-cover" />
          ) : (
            <div className="w-32 h-32 rounded-xl bg-slate-100 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 text-slate-300">
                <path d="M5 17H3a2 2 0 01-2-2V9a2 2 0 012-2h14l4 4v4a2 2 0 01-2 2h-2" />
                <circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" />
              </svg>
            </div>
          )}
          <label className="text-sm text-blue-600 font-medium cursor-pointer">
            {form.photo ? 'Changer la photo' : 'Ajouter une photo'}
            <input type="file" accept="image/*" className="hidden" onChange={gererPhoto} />
          </label>
          {form.photo && (
            <button type="button" onClick={() => changer('photo', '')} className="text-xs text-red-500">
              Supprimer
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Marque *</label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Renault"
              value={form.make}
              onChange={e => changer('make', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Modèle *</label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Clio"
              value={form.model}
              onChange={e => changer('model', e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Année</label>
            <input
              type="number"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="2020"
              value={form.year}
              onChange={e => changer('year', e.target.value)}
              min="1900"
              max="2100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Plaque</label>
            <input
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
              placeholder="AB-123-CD"
              value={form.plate}
              onChange={e => changer('plate', e.target.value.toUpperCase())}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Kilométrage actuel</label>
          <input
            type="number"
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="45 000"
            value={form.mileage}
            onChange={e => changer('mileage', e.target.value)}
            min="0"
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
          <button
            type="submit"
            className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  )
}
