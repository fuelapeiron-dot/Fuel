import React from 'react';
import { EquipmentDefinition, FuelType, EfficiencyUnit } from '../types';
import { Trash2, Plus, Database } from 'lucide-react';

interface EquipmentManagerProps {
  equipmentDb: EquipmentDefinition[];
  onUpdate: (updatedDb: EquipmentDefinition[]) => void;
}

export const EquipmentManager: React.FC<EquipmentManagerProps> = ({ equipmentDb, onUpdate }) => {
  
  const handleChange = (id: string, field: keyof EquipmentDefinition, value: any) => {
    const updated = equipmentDb.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    onUpdate(updated);
  };

  const handleAddRow = () => {
    const newRow: EquipmentDefinition = {
      id: crypto.randomUUID(),
      name: '',
      fuelType: FuelType.DIESEL,
      tankCapacity: 0,
      totalGaugeBars: 10,
      standardEfficiency: 0,
      efficiencyUnit: EfficiencyUnit.L_PER_HR
    };
    onUpdate([...equipmentDb, newRow]);
  };

  const handleDeleteRow = (id: string) => {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      const updated = equipmentDb.filter(item => item.id !== id);
      onUpdate(updated);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Database size={20} className="text-indigo-600" />
            Equipment Database
          </h2>
          <p className="text-sm text-slate-500">Manage equipment specifications for accurate efficiency calculations.</p>
        </div>
        <button 
          onClick={handleAddRow}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-500/20"
        >
          <Plus size={16} />
          Add Equipment
        </button>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="text-xs text-slate-500 uppercase bg-slate-100 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 border-b border-slate-200 w-[30%]">Equipment Name</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[15%]">Fuel Type</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[10%]">Tank Cap. (L)</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[10%]">Gauge Bars</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[15%]">Std. Efficiency</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[15%]">Unit</th>
              <th className="px-4 py-3 border-b border-slate-200 w-[5%] text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {equipmentDb.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                <td className="p-2">
                  <input 
                    type="text" 
                    className="w-full px-3 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-transparent transition outline-none font-medium text-slate-900 placeholder-slate-400"
                    value={item.name}
                    onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                    placeholder="Equipment Name"
                  />
                </td>
                <td className="p-2">
                  <select 
                    className="w-full px-2 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 bg-transparent outline-none cursor-pointer text-slate-900"
                    value={item.fuelType}
                    onChange={(e) => handleChange(item.id, 'fuelType', e.target.value)}
                  >
                    {Object.values(FuelType).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </td>
                <td className="p-2">
                  <input 
                    type="number" 
                    className="w-full px-3 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 bg-transparent outline-none font-mono text-slate-700"
                    value={item.tankCapacity}
                    onChange={(e) => handleChange(item.id, 'tankCapacity', parseFloat(e.target.value))}
                  />
                </td>
                <td className="p-2">
                  <input 
                    type="number" 
                    className="w-full px-3 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 bg-transparent outline-none font-mono text-slate-700"
                    value={item.totalGaugeBars}
                    onChange={(e) => handleChange(item.id, 'totalGaugeBars', parseFloat(e.target.value))}
                  />
                </td>
                <td className="p-2">
                  <input 
                    type="number" 
                    className="w-full px-3 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 bg-transparent outline-none font-mono text-slate-700 font-semibold"
                    value={item.standardEfficiency}
                    onChange={(e) => handleChange(item.id, 'standardEfficiency', parseFloat(e.target.value))}
                  />
                </td>
                <td className="p-2">
                   <select 
                    className={`w-full px-2 py-1.5 rounded border border-transparent hover:border-slate-300 focus:border-indigo-500 outline-none cursor-pointer text-xs font-bold ${item.efficiencyUnit === EfficiencyUnit.L_PER_HR ? 'text-orange-600 bg-orange-50' : 'text-blue-600 bg-blue-50'}`}
                    value={item.efficiencyUnit}
                    onChange={(e) => handleChange(item.id, 'efficiencyUnit', e.target.value)}
                  >
                    {Object.values(EfficiencyUnit).map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </td>
                <td className="p-2 text-center">
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDeleteRow(item.id);
                    }}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {equipmentDb.length === 0 && (
          <div className="p-12 text-center text-slate-400">
            No equipment data. Click "Add Equipment" to start.
          </div>
        )}
      </div>
    </div>
  );
};