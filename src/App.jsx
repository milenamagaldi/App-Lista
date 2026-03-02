import { useState, useEffect, use } from 'react'


import './App.css'

function App() {

  const [albuns, setAlbuns] = useState([])

  const buscarAlbuns = async () => {
    try {
      //fazer requisição
      const response = await fetch('https://jsonplaceholder.typicode.com/albums')
      //converter para json
      const data = await response.json()
      //atualizar o estado
      setAlbuns(data)
    } catch (error) {
      console.log("Erro ao buscar dados: ", error)
    }
  }
  //executa quando o componente é carregado
  useEffect(() => {
    buscarAlbuns()
  }, [])



  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>Lista de Álbuns</h2>
        <ul style={{listStyle: "none"}}>
          {albuns.map(album => (
            <li key={album.id}>
              <strong>ID:</strong> {album.id} -
              <strong>Título:</strong> {album.title}

            </li>

          ))}
        </ul>

      </div>
    </>
  )

}

export default App
