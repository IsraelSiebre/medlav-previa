import { describe, expect, it } from 'vitest';
import { clients, contracts, costKeys, defaultFilters, months, records, units } from '../data/model';
import { byCategory, byClient, byContract, filterRecords, monthly, safeDivide, simulate, summarize } from './index';

describe('base integrada demonstrativa', () => {
  it('mantém relações válidas e registros reproduzíveis por competência e contrato', () => {
    expect(records).toHaveLength(36 * 24);
    expect(new Set(records.map(r => r.id)).size).toBe(records.length);
    for (const r of records) {
      const contract = contracts.find(c => c.id === r.contractId);
      expect(contract?.clientId).toBe(r.clientId);
      expect(contract?.unitId).toBe(r.unitId);
      expect(clients.some(c => c.id === r.clientId)).toBe(true);
      expect(units.some(u => u.id === r.unitId)).toBe(true);
      expect(months).toContain(r.month);
      expect(r.kgProcessed).toBeCloseTo(r.kgInitial + r.kgReworked, 2);
      expect(r.kgBilled).toBeLessThanOrEqual(r.kgInitial);
    }
  });
  it('reconcilia receitas, categorias, clientes e contratos sem duplicar custos', () => {
    const rows = filterRecords(defaultFilters), total = summarize(rows);
    expect(total.net).toBeCloseTo(total.gross - total.deductions, 5);
    expect(total.result).toBeCloseTo(total.net - total.cost, 5);
    expect(byCategory(rows).reduce((a, c) => a + c.value, 0)).toBeCloseTo(total.cost, 5);
    expect(byClient(rows).reduce((a, c) => a + c.cost, 0)).toBeCloseTo(total.cost, 5);
    expect(byContract(rows).reduce((a, c) => a + c.net, 0)).toBeCloseTo(total.net, 5);
    expect(rows.reduce((a,r)=>a+costKeys.reduce((b,k)=>b+r.costs[k],0),0)).toBeCloseTo(total.cost,5);
    expect(total.costPerKg).toBeCloseTo(total.cost / total.kgProcessed, 8);
    expect(total.marginPerKg).toBeCloseTo(total.result / total.kgBilled, 8);
    expect(total.margin).toBeCloseTo(total.result / total.net * 100, 8);
    expect(total.contribution).toBeCloseTo(total.net - total.variable, 5);
    expect(total.ebitda - total.costs.depreciation).toBeCloseTo(total.result, 5);
  });
  it('respeita filtros combinados e compara períodos a partir dos registros', () => {
    const rows = filterRecords({...defaultFilters,startMonth:'2026-10',endMonth:'2026-11',unitId:'u1',clientId:'c1'});
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every(r=>r.unitId==='u1' && r.clientId==='c1' && r.month>='2026-10' && r.month<='2026-11')).toBe(true);
    const periods=monthly(rows);
    expect(periods).toHaveLength(2);
    expect(periods.reduce((a,p)=>a+p.net,0)).toBeCloseTo(summarize(rows).net,5);
  });
  it('trata períodos vazios e divisões por zero', () => {
    expect(safeDivide(4,0)).toBe(0);
    const empty=summarize([]);
    expect(empty.margin).toBe(0);
    expect(empty.costPerKg).toBe(0);
    expect(empty.sla).toBe(0);
  });
  it('simula alterações sem modificar a base e respeita capacidade', () => {
    const rows=filterRecords(defaultFilters), before=JSON.stringify(rows);
    const baseline=simulate(rows), scenario=simulate(rows,{price:5,water:10,volume:5});
    expect(baseline.projectedResult).toBeCloseTo(baseline.current.result,5);
    expect(scenario.projectedResult).toBeGreaterThan(baseline.projectedResult);
    expect(scenario.projectedUtilization).toBeGreaterThan(baseline.projectedUtilization);
    expect(JSON.stringify(rows)).toBe(before);
  });
});
