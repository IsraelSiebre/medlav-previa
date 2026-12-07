import { useState, type ReactNode } from 'react';
import { Activity, BarChart3, Boxes, Building2, CalendarDays, ChevronLeft, ChevronRight, ClipboardList, Droplets, Factory, FileBarChart, Gauge, HandCoins, Lightbulb, Menu, PackageCheck, PieChart, ReceiptText, RotateCcw, Settings2, ShieldCheck, SlidersHorizontal, Target, Truck, Users, Wallet, Wrench, X } from 'lucide-react';
import logo from '../assets/logo-azul.png';
import type { Filters } from '../data/model';
import '../styles/shell.css';

type NavItem = { id: string; label: string; icon: typeof Activity };
export const navigation: { title: string; items: NavItem[] }[] = [
  { title: 'GESTÃO ESTRATÉGICA', items: [ { id: 'visao-geral', label: 'Visão Geral', icon: BarChart3 }, { id: 'insights', label: 'Central de Insights', icon: Lightbulb }, { id: 'metas', label: 'Metas e Indicadores', icon: Target } ] },
  { title: 'CLIENTES E CONTRATOS', items: [ { id: 'clientes', label: 'Clientes', icon: Building2 }, { id: 'contratos', label: 'Contratos', icon: ClipboardList }, { id: 'rentabilidade', label: 'Rentabilidade por Cliente', icon: PieChart } ] },
  { title: 'GESTÃO OPERACIONAL', items: [ { id: 'producao', label: 'Produção', icon: Factory }, { id: 'servicos', label: 'Serviços', icon: PackageCheck }, { id: 'produtividade', label: 'Produtividade', icon: Gauge }, { id: 'qualidade', label: 'Qualidade e Enxoval', icon: ShieldCheck } ] },
  { title: 'RECURSOS E INFRAESTRUTURA', items: [ { id: 'mao-de-obra', label: 'Mão de Obra', icon: Users }, { id: 'insumos', label: 'Insumos e Produtos Químicos', icon: Boxes }, { id: 'utilidades', label: 'Água, Energia e Utilidades', icon: Droplets }, { id: 'equipamentos', label: 'Equipamentos e Manutenção', icon: Wrench }, { id: 'logistica', label: 'Logística', icon: Truck } ] },
  { title: 'GESTÃO FINANCEIRA', items: [ { id: 'financeiro', label: 'Financeiro', icon: Wallet }, { id: 'custos', label: 'Custos', icon: ReceiptText }, { id: 'dre', label: 'DRE Gerencial', icon: FileBarChart }, { id: 'orcamento', label: 'Orçamento', icon: HandCoins }, { id: 'simulador', label: 'Simulador de Cenários', icon: SlidersHorizontal } ] },
];
export type FilterOption = { value: string; label: string };
type Props = { module: string; filters: Filters; setFilters: (filters: Filters) => void; defaultFilters: Filters; options: { units: FilterOption[]; clients: FilterOption[]; contracts: FilterOption[]; services: FilterOption[]; costCenters: FilterOption[] }; children: ReactNode };

export function Shell({ module, filters, setFilters, defaultFilters, options, children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [advanced, setAdvanced] = useState(false);
  const active = navigation.flatMap(group => group.items).find(item => item.id === module) || navigation[0].items[0];
  const update = (key: keyof Filters, value: string) => setFilters({ ...filters, [key]: value });
  const select = (label: string, key: keyof Filters, values: FilterOption[]) => <label className="filter-field"><span>{label}</span><select value={filters[key]} onChange={e => update(key, e.target.value)}><option value="">Todos</option>{values.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
  return <div className={`app-shell ${collapsed ? 'is-collapsed' : ''}`}>
    {mobileOpen && <button className="sidebar-backdrop" aria-label="Fechar menu" onClick={() => setMobileOpen(false)} />}
    <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="sidebar-brand"><a href="#/visao-geral" aria-label="Medlav, visão geral" onClick={() => setMobileOpen(false)}><img src={logo} alt="Medlav Lavanderia Hospitalar" /></a><button className="collapse-button" aria-label={collapsed ? 'Expandir menu' : 'Recolher menu'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}</button><button className="mobile-close icon-button" aria-label="Fechar menu" onClick={() => setMobileOpen(false)}><X size={18} /></button></div>
      <div className="sidebar-caption">INTELIGÊNCIA GERENCIAL</div>
      <nav className="sidebar-nav" aria-label="Módulos Medlav">{navigation.map(group => <div className="nav-group" key={group.title}><div className="nav-heading">{group.title}</div>{group.items.map(item => <a key={item.id} title={item.label} className={`nav-item ${active.id === item.id ? 'active' : ''}`} href={`#/${item.id}`} onClick={() => setMobileOpen(false)}><item.icon size={17} strokeWidth={1.8} /><span>{item.label}</span></a>)}</div>)}</nav>
      <div className="sidebar-footer"><span className="status-dot" /> <span>Ambiente demonstrativo<br /><small>Dados simulados</small></span></div>
    </aside>
    <main className="main-area"><header className="topbar"><button className="mobile-menu icon-button" aria-label="Abrir menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button><div className="topbar-crumb">Medlav <span>/</span> <strong>{active.label}</strong></div><div className="topbar-right"><span className="demo-badge"><span className="status-dot" /> Ambiente demonstrativo — Dados simulados</span><div className="avatar">M</div></div></header>
      <div className="content-wrap">
      <section className="filter-bar" aria-label="Filtros globais"><div className="filter-main"><div className="filter-title"><CalendarDays size={16} /><span>Filtros</span></div><label className="filter-field date-field"><span>De</span><input type="month" value={filters.startMonth} onChange={e => update('startMonth', e.target.value)} /></label><label className="filter-field date-field"><span>Até</span><input type="month" value={filters.endMonth} onChange={e => update('endMonth', e.target.value)} /></label>{select('Unidade', 'unitId', options.units)}{select('Cliente', 'clientId', options.clients)}<button className={`filter-toggle ${advanced ? 'selected' : ''}`} onClick={() => setAdvanced(!advanced)}><Settings2 size={15} /> <span>Mais filtros</span></button><button className="reset-filter" onClick={() => setFilters(defaultFilters)} title="Limpar filtros"><RotateCcw size={15} /><span>Limpar</span></button></div>{advanced && <div className="filter-advanced">{select('Contrato', 'contractId', options.contracts)}{select('Serviço', 'service', options.services)}<p>O recorte por centro de custo ainda não está disponível nesta demonstração.</p></div>}</section>
      {children}<footer className="page-footer"><span>Medlav · Inteligência Gerencial</span><span>Ambiente demonstrativo — Dados simulados</span></footer></div></main>
  </div>;
}



