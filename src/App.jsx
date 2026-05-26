import { useState } from 'react'
import { useStorage } from './hooks/useStorage'
import Nav from './components/Nav'
import Tableau from './components/Tableau'
import VehiculeList from './components/VehiculeList'
import VehiculeDetail from './components/VehiculeDetail'

export default function App() {
  const [vehicules, setVehicules] = useStorage('vehicules', [])
  const [entretiens, setEntretiens] = useStorage('entretiens', [])
  const [echeances, setEcheances] = useStorage('echeances', [])

  const [page, setPage] = useState('tableau')
  const [vehiculeId, setVehiculeId] = useState(null)

  function ouvrirVehicule(id) {
    setVehiculeId(id)
    setPage('detail')
  }

  function retour() {
    setVehiculeId(null)
    setPage('vehicules')
  }

  const vehiculeActif = vehicules.find(v => v.id === vehiculeId)

  return (
    <div className="min-h-screen flex flex-col max-w-lg mx-auto">
      <main className="flex-1 pb-20">
        {page === 'tableau' && (
          <Tableau
            vehicules={vehicules}
            echeances={echeances}
            onOuvrirVehicule={ouvrirVehicule}
          />
        )}
        {page === 'vehicules' && (
          <VehiculeList
            vehicules={vehicules}
            setVehicules={setVehicules}
            onOuvrirVehicule={ouvrirVehicule}
          />
        )}
        {page === 'detail' && vehiculeActif && (
          <VehiculeDetail
            vehicule={vehiculeActif}
            vehicules={vehicules}
            setVehicules={setVehicules}
            entretiens={entretiens.filter(e => e.vehiculeId === vehiculeId)}
            setEntretiens={setEntretiens}
            echeances={echeances.filter(e => e.vehiculeId === vehiculeId)}
            setEcheances={setEcheances}
            onRetour={retour}
          />
        )}
      </main>
      <Nav
        page={page === 'detail' ? 'vehicules' : page}
        onChange={p => { setVehiculeId(null); setPage(p) }}
      />
    </div>
  )
}
