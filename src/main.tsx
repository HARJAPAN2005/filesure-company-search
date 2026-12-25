import { createRoot } from 'react-dom/client'
import csv from '../companies.csv?raw'
import { parseCompanies } from './data.ts'
import { createDirectory } from './search/index.ts'
import { App } from './App.tsx'
import './styles.css'

function loadDirectory() {
  try {
    return createDirectory(parseCompanies(csv))
  } catch (error) {
    console.error('Could not load the company directory', error)
    return null
  }
}

createRoot(document.getElementById('root')!).render(<App directory={loadDirectory()} />)
