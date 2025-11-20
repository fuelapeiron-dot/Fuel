import React, { useState } from 'react';
import { FuelRequest, RequestStatus, UserRole, FuelType, EquipmentDefinition, EfficiencyUnit } from '../types';
import { Save, AlertCircle, Fuel, Truck, Search, Info } from 'lucide-react';

interface RequestFormProps {
  onSubmit: (request: FuelRequest) => void;
  onCancel: () => void;
  equipmentDb: EquipmentDefinition[];
}

export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit, onCancel, equipmentDb }) => {
  const [validationError, setValidationError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    projectName: '',
    equipmentName: '',
    fuelType: FuelType.DIESEL,
    purpose: '',
    quantity: 0
  });

  const handleEquipmentChange = (val: string) => {
    const equipment = equipmentDb.find(e => e.name === val);
    setFormData(prev => ({
        ...prev, 
        equipmentName: val,
        // Auto-select fuel type if equipment is found
        fuelType: equipment ? equipment.fuelType : prev.fuelType
    }));
    setValidationError(null);
  };

  const getSelectedEquipment = () => equipmentDb.find(e => e.name === formData.equipmentName);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Strict validation: Check if typed equipment is in the list
    const isValidEquipment = equipmentDb.some(e => e.name === formData.equipmentName);
    if (!isValidEquipment) {
      setValidationError("Please select a valid equipment from the dropdown list.");
      return;
    }

    // Construct new request immediately without AI analysis
    const newRequest: FuelRequest = {
      id: crypto.randomUUID(),
      projectName: formData.projectName,
      equipmentName: formData.equipmentName,
      fuelType: formData.fuelType,
      purpose: formData.purpose,
      quantity: formData.quantity,
      unit: 'Liters',
      status: RequestStatus.PENDING_SITE_APPROVAL,
      requesterName: 'John Doe (You)',
      createdAt: new Date().toISOString(),
      approvalHistory: [
        {
          role: UserRole.REQUESTER,
          action: 'CREATED',
          timestamp: new Date().toISOString(),
          note: 'Request submitted'
        }
      ]
    };

    onSubmit(newRequest);
  };

  const selectedEq = getSelectedEquipment();

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 bg-indigo-50 border-b border-indigo-100">
        <h2 className="text-xl font-bold text-indigo-900">New Fuel Request</h2>
        <p className="text-sm text-indigo-600">Fill out the details below.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Project Name</label>
            <input
              required
              type="text"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-slate-900 bg-white"
              placeholder="e.g., Highway Expansion Ph2"
              value={formData.projectName}
              onChange={(e) => setFormData({...formData, projectName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <Truck size={16} className="text-slate-400" />
              Equipment Name
            </label>
            <div className="relative">
              <input
                required
                list="equipment-options"
                type="text"
                className={`w-full px-4 py-2 rounded-lg border bg-white text-slate-900 ${validationError ? 'border-red-300 focus:ring-red-500' : 'border-slate-300 focus:ring-indigo-500'} focus:ring-2 focus:border-transparent outline-none transition`}
                placeholder="Type to search equipment..."
                value={formData.equipmentName}
                onChange={(e) => handleEquipmentChange(e.target.value)}
              />
              <datalist id="equipment-options">
                {equipmentDb.map((eq) => (
                  <option key={eq.id} value={eq.name} />
                ))}
              </datalist>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                 <Search size={14} />
              </div>
            </div>
            {validationError && (
              <p className="text-xs text-red-600 flex items-center gap-1 mt-1 animate-pulse">
                <AlertCircle size={12} /> {validationError}
              </p>
            )}
            {selectedEq && (
                <div className="flex flex-wrap gap-2 mt-2">
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                        Tank: {selectedEq.tankCapacity} L
                    </span>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                        Eff: {selectedEq.standardEfficiency} {selectedEq.efficiencyUnit}
                    </span>
                </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700 flex items-center gap-2">
              <Fuel size={16} className="text-slate-400" />
              Fuel Type
            </label>
            <select
              required
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-white text-slate-900"
              value={formData.fuelType}
              onChange={(e) => setFormData({...formData, fuelType: e.target.value as FuelType})}
            >
              {Object.values(FuelType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Quantity (Liters)</label>
            <div className="relative">
              <input
                required
                type="number"
                min="1"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-slate-900 bg-white"
                placeholder="0.00"
                value={formData.quantity || ''}
                onChange={(e) => setFormData({...formData, quantity: parseFloat(e.target.value)})}
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-500 text-sm">
                Liters
              </div>
            </div>
            {selectedEq && formData.quantity > selectedEq.tankCapacity && (
                <p className="text-xs text-orange-500 flex items-center gap-1 mt-1">
                    <Info size={12} /> Warning: Quantity exceeds tank capacity ({selectedEq.tankCapacity}L).
                </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Purpose of Request</label>
          <textarea
            required
            rows={3}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition text-slate-900 bg-white"
            placeholder="Briefly describe why this fuel is needed..."
            value={formData.purpose}
            onChange={(e) => setFormData({...formData, purpose: e.target.value})}
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-lg text-sm font-medium transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition flex items-center gap-2 shadow-lg shadow-indigo-500/20"
          >
            <Save size={18} />
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
};