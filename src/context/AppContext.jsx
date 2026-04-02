import { createContext, useContext, useState, useEffect } from 'react'
import { initialData } from '../data/initialData'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem('phonefix_data')
      return stored ? JSON.parse(stored) : initialData
    } catch {
      return initialData
    }
  })

  useEffect(() => {
    localStorage.setItem('phonefix_data', JSON.stringify(data))
  }, [data])

  const updateSection = (section, newData) => {
    setData(prev => ({ ...prev, [section]: newData }))
  }

  const addItem = (section, item) => {
    setData(prev => ({
      ...prev,
      [section]: [...(prev[section] || []), { ...item, id: Date.now().toString() }]
    }))
  }

  const updateItem = (section, id, updates) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? { ...item, ...updates } : item
      )
    }))
  }

  const deleteItem = (section, id) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }))
  }

  const resetData = () => {
    setData(initialData)
    localStorage.removeItem('phonefix_data')
  }

  return (
    <AppContext.Provider value={{ data, updateSection, addItem, updateItem, deleteItem, resetData }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
