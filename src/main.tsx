import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter, useLocation} from 'react-router-dom';
import {Shell} from './components/Shell';
import Dashboard from './modules/Dashboard';
import {clients, contracts, units, services, defaultFilters, type Filters} from './data/model';
import './styles/fonts.css';

function App() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const path = useLocation().pathname.split('/').filter(Boolean);
  const module = path[0] || 'visao-geral';
  const options = {
    units: units.map(x => ({value:x.id,label:x.name})),
    clients: clients.map(x => ({value:x.id,label:x.name})),
    contracts: contracts.map(x => ({value:x.id,label:`${x.id.toUpperCase()} · ${clients.find(c=>c.id===x.clientId)?.name ?? ''}`})),
    services: services.map(x => ({value:x,label:x})),
    costCenters: []
  };
  return <Shell module={module} filters={filters} setFilters={setFilters} defaultFilters={defaultFilters} options={options}><Dashboard module={module} filters={filters}/></Shell>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><HashRouter><App/></HashRouter></React.StrictMode>);

