import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { RequestForm } from './components/RequestForm';
import { Stats } from './components/Stats';
import { EquipmentManager } from './components/EquipmentManager';
import { FuelRequest, UserRole, RequestStatus, FuelType, SiteManagerVerification, EquipmentDefinition, EfficiencyUnit } from './types';
import { StatusBadge } from './components/StatusBadge';
import { Check, X, AlertOctagon, ShieldAlert, Fuel, Menu, Camera, FileText, Gauge, History, TrendingUp, ArrowDown, ArrowUp, Calculator } from 'lucide-react';

// Mock Initial Data with Fuel Type
const INITIAL_REQUESTS: FuelRequest[] = [
  {
    id: '1',
    projectName: 'Downtown Metro Link',
    equipmentName: 'Excavator CAT 320',
    fuelType: FuelType.DIESEL,
    purpose: 'Weekly refueling for excavation at site B',
    quantity: 450,
    unit: 'Liters',
    status: RequestStatus.APPROVED,
    requesterName: 'Mike Builder',
    createdAt: '2023-10-25T09:00:00Z',
    siteManagerVerification: {
      supplierName: 'Shell Station Main',
      lastRefuelDate: '2023-10-18',
      lastRefuelQuantity: 360, // Added 360L
      lastRefuelOdometer: 12525, 
      currentOdometer: 12550,    // Delta 25 hrs
      lastRefuelGaugeBars: 1.5,    // Decimal support
      currentGaugeBars: 2.5,       // Decimal support
      proofReceipt: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=60&w=300',
      proofGaugeBeforeRefuel: 'https://images.unsplash.com/photo-1580901368919-7738ef321abd?auto=format&fit=crop&q=60&w=300',
      proofGaugeAfterRefuel: 'https://images.unsplash.com/photo-1580901368919-7738ef321abd?auto=format&fit=crop&q=60&w=300',
      proofGaugeCurrent: 'https://images.unsplash.com/photo-1580901368919-7738ef321abd?auto=format&fit=crop&q=60&w=300',
      timestamp: '2023-10-25T14:00:00Z'
    },
    approvalHistory: [
      { role: UserRole.REQUESTER, action: 'CREATED', timestamp: '2023-10-25T09:00:00Z' },
      { role: UserRole.SITE_MANAGER, action: 'APPROVED', timestamp: '2023-10-25T14:00:00Z' },
      { role: UserRole.LOGISTICS_MANAGER, action: 'APPROVED', timestamp: '2023-10-26T09:00:00Z' }
    ]
  },
  {
    id: '2',
    projectName: 'Harbor Bridge Repair',
    equipmentName: 'Generator 500kVA',
    fuelType: FuelType.DIESEL,
    purpose: 'Backup power for night shift welding',
    quantity: 2000,
    unit: 'Liters',
    status: RequestStatus.PENDING_SITE_APPROVAL,
    requesterName: 'Sarah Tech',
    createdAt: '2023-10-26T14:30:00Z',
    approvalHistory: [
       { role: UserRole.REQUESTER, action: 'CREATED', timestamp: '2023-10-26T14:30:00Z' }
    ]
  },
  {
    id: '3',
    projectName: 'Site Office Maintenance',
    equipmentName: 'Ford F-150 Utility',
    fuelType: FuelType.UNLEADED,
    purpose: 'Site transport for engineers',
    quantity: 80,
    unit: 'Liters',
    status: RequestStatus.PENDING_LOGISTICS_APPROVAL,
    requesterName: 'John Doe',
    createdAt: '2023-10-27T10:00:00Z',
    siteManagerVerification: {
      supplierName: 'Petron Highway',
      lastRefuelDate: '2023-10-20',
      lastRefuelQuantity: 70,
      lastRefuelOdometer: 45000,
      currentOdometer: 45500, // Delta 500 km
      lastRefuelGaugeBars: 2.2, // Decimal support
      currentGaugeBars: 3.4,    // Decimal support
      proofReceipt: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=60&w=300',
      proofGaugeBeforeRefuel: null,
      proofGaugeAfterRefuel: null,
      proofGaugeCurrent: 'https://images.unsplash.com/photo-1615900119312-2acd3a71f3aa?auto=format&fit=crop&q=60&w=300',
      timestamp: '2023-10-27T12:00:00Z'
    },
    approvalHistory: [
       { role: UserRole.REQUESTER, action: 'CREATED', timestamp: '2023-10-27T10:00:00Z' },
       { role: UserRole.SITE_MANAGER, action: 'APPROVED', timestamp: '2023-10-27T12:00:00Z' }
    ]
  }
];

const INITIAL_VERIFICATION_FORM: SiteManagerVerification = {
  supplierName: '',
  lastRefuelDate: '',
  lastRefuelQuantity: 0,
  lastRefuelOdometer: 0,
  currentOdometer: 0,
  lastRefuelGaugeBars: 0,
  currentGaugeBars: 0,
  proofReceipt: null,
  proofGaugeBeforeRefuel: null,
  proofGaugeAfterRefuel: null,
  proofGaugeCurrent: null,
  timestamp: ''
};

// Pre-populate some data to simulate a database
const INITIAL_EQUIPMENT_DB: EquipmentDefinition[] = [
  { id: '1', name: "Backhoe 1 320DMZD", fuelType: FuelType.DIESEL, tankCapacity: 350, totalGaugeBars: 10, standardEfficiency: 20, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '2', name: "Excavator CAT 320", fuelType: FuelType.DIESEL, tankCapacity: 400, totalGaugeBars: 10, standardEfficiency: 22, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '3', name: "Ford F-150 Utility", fuelType: FuelType.UNLEADED, tankCapacity: 90, totalGaugeBars: 8, standardEfficiency: 7, efficiencyUnit: EfficiencyUnit.KM_PER_L },
  { id: '4', name: "Generator 500kVA", fuelType: FuelType.DIESEL, tankCapacity: 1000, totalGaugeBars: 10, standardEfficiency: 60, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '5', name: "Payloader LW300FN", fuelType: FuelType.DIESEL, tankCapacity: 200, totalGaugeBars: 10, standardEfficiency: 15, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '6', name: "Hilux LAP-3935", fuelType: FuelType.DIESEL, tankCapacity: 80, totalGaugeBars: 8, standardEfficiency: 10, efficiencyUnit: EfficiencyUnit.KM_PER_L },
  { id: '7', name: "Dumptruck 1 ANA-9549", fuelType: FuelType.DIESEL, tankCapacity: 250, totalGaugeBars: 10, standardEfficiency: 4, efficiencyUnit: EfficiencyUnit.KM_PER_L },
  { id: '8', name: "Road Roller 1 TJL-05814", fuelType: FuelType.DIESEL, tankCapacity: 150, totalGaugeBars: 10, standardEfficiency: 12, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '9', name: "IGG 1 Gasoline Generator", fuelType: FuelType.GASOLINE, tankCapacity: 25, totalGaugeBars: 4, standardEfficiency: 2, efficiencyUnit: EfficiencyUnit.L_PER_HR },
  { id: '10', name: "Canter 1 MBE-2555", fuelType: FuelType.DIESEL, tankCapacity: 100, totalGaugeBars: 10, standardEfficiency: 8, efficiencyUnit: EfficiencyUnit.KM_PER_L },
];

export default function App() {
  const [requests, setRequests] = useState<FuelRequest[]>(() => {
    const saved = localStorage.getItem('fuelRequests');
    return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
  });

  const [equipmentDb, setEquipmentDb] = useState<EquipmentDefinition[]>(() => {
    const saved = localStorage.getItem('equipmentDb');
    return saved ? JSON.parse(saved) : INITIAL_EQUIPMENT_DB;
  });

  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.REQUESTER);
  const [activeView, setActiveView] = useState<'dashboard' | 'new-request' | 'database'>('dashboard');
  const [selectedRequest, setSelectedRequest] = useState<FuelRequest | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State for Site Manager Verification Form
  const [verificationForm, setVerificationForm] = useState<SiteManagerVerification>(INITIAL_VERIFICATION_FORM);

  useEffect(() => {
    localStorage.setItem('fuelRequests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('equipmentDb', JSON.stringify(equipmentDb));
  }, [equipmentDb]);

  // Reset verification form when modal opens/closes or request changes
  useEffect(() => {
    if (selectedRequest) {
      // If existing verification exists (editing or viewing), load it. Otherwise reset.
      if (selectedRequest.siteManagerVerification) {
         setVerificationForm(selectedRequest.siteManagerVerification);
      } else {
         setVerificationForm(INITIAL_VERIFICATION_FORM);
      }
    }
  }, [selectedRequest]);

  const handleNewRequest = (req: FuelRequest) => {
    setRequests([req, ...requests]);
    setActiveView('dashboard');
  };

  const handleApproval = (id: string, approved: boolean) => {
    setRequests(prevRequests => prevRequests.map(req => {
      if (req.id !== id) return req;

      let newStatus = req.status;
      let updatedReq = { ...req };
      
      if (!approved) {
        newStatus = RequestStatus.REJECTED;
      } else {
        // Logic for multi-level approval
        if (currentRole === UserRole.SITE_MANAGER && req.status === RequestStatus.PENDING_SITE_APPROVAL) {
          newStatus = RequestStatus.PENDING_LOGISTICS_APPROVAL;
          // Attach verification data
          updatedReq.siteManagerVerification = {
            ...verificationForm,
            timestamp: new Date().toISOString()
          };
        } else if (currentRole === UserRole.LOGISTICS_MANAGER && req.status === RequestStatus.PENDING_LOGISTICS_APPROVAL) {
          newStatus = RequestStatus.APPROVED;
        }
      }

      return {
        ...updatedReq,
        status: newStatus,
        approvalHistory: [
          ...req.approvalHistory,
          {
            role: currentRole,
            action: approved ? 'APPROVED' : 'REJECTED',
            timestamp: new Date().toISOString()
          }
        ]
      };
    }));
    setSelectedRequest(null);
  };

  const handleVerificationInput = (field: keyof SiteManagerVerification, value: string | number) => {
    setVerificationForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleVerificationImageUpload = (field: keyof SiteManagerVerification, file: File | undefined) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVerificationForm(prev => ({
          ...prev,
          [field]: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Filter requests based on role permissions
  const visibleRequests = requests.filter(req => {
    if (currentRole === UserRole.REQUESTER) return true; // Requester sees all
    if (currentRole === UserRole.SITE_MANAGER) return true;
    if (currentRole === UserRole.LOGISTICS_MANAGER) return req.status !== RequestStatus.PENDING_SITE_APPROVAL; // Logistics only sees what passed site manager
    return true;
  });

  // Can the current user act on this specific request?
  const canAct = (req: FuelRequest) => {
    if (req.status === RequestStatus.APPROVED || req.status === RequestStatus.REJECTED) return false;
    if (currentRole === UserRole.SITE_MANAGER && req.status === RequestStatus.PENDING_SITE_APPROVAL) return true;
    if (currentRole === UserRole.LOGISTICS_MANAGER && req.status === RequestStatus.PENDING_LOGISTICS_APPROVAL) return true;
    return false;
  };

  // Helper to check if site manager form is valid
  const isVerificationComplete = () => {
    return (
      verificationForm.supplierName &&
      verificationForm.lastRefuelDate &&
      verificationForm.lastRefuelQuantity > 0 &&
      verificationForm.proofReceipt &&
      verificationForm.proofGaugeCurrent
    );
  };

  // Helper to get equipment definition
  const getEquipmentDef = (name: string) => equipmentDb.find(e => e.name === name);

  // Helper for modal content to avoid repetition
  const modalContentEquipment = selectedRequest ? getEquipmentDef(selectedRequest.equipmentName) : undefined;
  const maxGaugeBars = modalContentEquipment ? modalContentEquipment.totalGaugeBars : 10;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar 
        currentRole={currentRole} 
        onRoleChange={setCurrentRole}
        activeView={activeView}
        onViewChange={setActiveView}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen transition-all duration-300 md:ml-64">
        {/* Mobile Header */}
        <header className="bg-white border-b border-slate-200 p-4 flex items-center gap-3 md:hidden sticky top-0 z-20 shadow-sm">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg active:bg-slate-200"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white text-xs font-bold">F</div>
            <span className="font-bold text-slate-900 text-lg">FuelFlow</span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-[1600px] mx-auto w-full">
          
          {/* View Header */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 sm:mb-8 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {activeView === 'dashboard' && 'Dashboard'}
                {activeView === 'new-request' && 'Submit Request'}
                {activeView === 'database' && 'Equipment Database'}
              </h2>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-slate-500">Current Role:</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {currentRole.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>

          {activeView === 'new-request' && (
            <RequestForm 
              onSubmit={handleNewRequest} 
              onCancel={() => setActiveView('dashboard')} 
              equipmentDb={equipmentDb}
            />
          )}
          
          {activeView === 'database' && (
             <div className="h-[calc(100vh-200px)]">
               <EquipmentManager equipmentDb={equipmentDb} onUpdate={setEquipmentDb} />
             </div>
          )}

          {activeView === 'dashboard' && (
            <div className="space-y-6">
              <Stats requests={requests} />

              {/* Request List */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">Recent Requests</h3>
                    <p className="text-sm text-slate-400">Review and manage fuel requisitions</p>
                  </div>
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                    {visibleRequests.length} Records
                  </span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left min-w-[1000px]">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
                      <tr>
                        <th className="px-6 py-4 font-semibold w-64">Project & Equipment</th>
                        <th className="px-6 py-4 font-semibold w-48">Fuel & Quantity</th>
                        <th className="px-6 py-4 font-semibold">Purpose</th>
                        <th className="px-6 py-4 font-semibold w-40">Status</th>
                        <th className="px-6 py-4 font-semibold text-right w-24">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {visibleRequests.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900 truncate max-w-[200px]" title={req.projectName}>{req.projectName}</div>
                            <div className="text-slate-500 text-xs mt-0.5 truncate max-w-[200px]">{req.equipmentName}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900">{req.quantity.toLocaleString()} {req.unit}</div>
                            <div className="text-slate-500 text-xs inline-flex items-center gap-1.5 mt-0.5 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                               <Fuel size={10} className="text-indigo-500" /> {req.fuelType}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-600">
                            <div className="truncate max-w-[250px]" title={req.purpose}>{req.purpose}</div>
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={req.status} />
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => setSelectedRequest(req)}
                              className="text-indigo-600 hover:text-indigo-800 font-medium text-xs bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-3 py-1.5 rounded-md transition-all hover:shadow-sm"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                      {visibleRequests.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-24 text-center text-slate-400">
                            <div className="flex flex-col items-center gap-3">
                              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                                <Fuel size={24} className="text-slate-300" />
                              </div>
                              <p>No requests found.</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Modal for Details/Approval - Mobile Optimized */}
        {selectedRequest && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col animate-in fade-in zoom-in-95 duration-200">
              <div className="p-4 sm:p-6 border-b border-slate-100 flex justify-between items-start bg-white sticky top-0 z-10">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">Request Details</h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">ID: {selectedRequest.id.substring(0,8)}...</p>
                </div>
                <button 
                  onClick={() => setSelectedRequest(null)} 
                  className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-4 sm:p-6 space-y-6 overflow-y-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* Left Column: Basic Details */}
                  <div className="lg:col-span-1 space-y-6">
                     <div className="space-y-4">
                        
                         <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Project</label>
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                              <p className="text-slate-900 font-semibold">{selectedRequest.projectName}</p>
                              <p className="text-slate-500 text-sm">{selectedRequest.equipmentName}</p>
                            </div>
                         </div>

                         <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Request</label>
                            <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                               <p className="text-2xl font-bold text-slate-900">{selectedRequest.quantity} <span className="text-sm font-normal text-slate-500">L</span></p>
                               <div className="flex items-center gap-2 mt-1">
                                 <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{selectedRequest.fuelType}</span>
                               </div>
                            </div>
                         </div>

                         <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Purpose</label>
                            <div className="bg-slate-50 p-3 rounded-lg text-slate-700 text-sm border border-slate-200 italic">
                              "{selectedRequest.purpose}"
                            </div>
                        </div>
                     </div>
                  </div>

                  {/* Right Column: Verification & Actions */}
                  <div className="lg:col-span-2 space-y-6">
                    
                    {/* SITE MANAGER ACTION AREA: Verification Form */}
                    {currentRole === UserRole.SITE_MANAGER && canAct(selectedRequest) && (
                      <div className="bg-white border border-indigo-100 rounded-xl shadow-sm p-5 space-y-4 ring-1 ring-indigo-500/10">
                         <div className="flex items-center gap-2 mb-2 pb-2 border-b border-indigo-50">
                            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                              <Check size={18} />
                            </div>
                            <h4 className="font-bold text-slate-900">Site Manager Verification</h4>
                         </div>
                         
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600">Gas Station / Supplier</label>
                              <input type="text" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900" 
                                value={verificationForm.supplierName} 
                                onChange={(e) => handleVerificationInput('supplierName', e.target.value)}
                                placeholder="e.g. Shell Main St."
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600">Last Refuel Date</label>
                              <input type="date" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                value={verificationForm.lastRefuelDate}
                                onChange={(e) => handleVerificationInput('lastRefuelDate', e.target.value)}
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600">Last Refueled Quantity (L)</label>
                              <input type="number" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                value={verificationForm.lastRefuelQuantity || ''}
                                onChange={(e) => handleVerificationInput('lastRefuelQuantity', parseFloat(e.target.value))}
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600">Odometer/SMR During Refuel</label>
                              <input type="number" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                value={verificationForm.lastRefuelOdometer || ''}
                                onChange={(e) => handleVerificationInput('lastRefuelOdometer', parseFloat(e.target.value))}
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600">Current Odometer/SMR</label>
                              <input type="number" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                value={verificationForm.currentOdometer || ''}
                                onChange={(e) => handleVerificationInput('currentOdometer', parseFloat(e.target.value))}
                              />
                           </div>
                         </div>

                         <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600 block">Gauge Bars (Before Last Refuel)</label>
                              <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    step="0.1"
                                    min="0"
                                    max={maxGaugeBars}
                                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                    value={verificationForm.lastRefuelGaugeBars || ''}
                                    onChange={(e) => handleVerificationInput('lastRefuelGaugeBars', parseFloat(e.target.value))}
                                />
                                <span className="text-xs text-slate-500 whitespace-nowrap">/ {maxGaugeBars}</span>
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-xs font-semibold text-slate-600 block">Gauge Bars (Current)</label>
                              <div className="flex items-center gap-2">
                                <input 
                                    type="number" 
                                    step="0.1"
                                    min="0"
                                    max={maxGaugeBars}
                                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md text-slate-900"
                                    value={verificationForm.currentGaugeBars || ''}
                                    onChange={(e) => handleVerificationInput('currentGaugeBars', parseFloat(e.target.value))}
                                />
                                <span className="text-xs text-slate-500 whitespace-nowrap">/ {maxGaugeBars}</span>
                              </div>
                            </div>
                         </div>

                         <div className="space-y-2 border-t border-slate-100 pt-4">
                           <label className="text-xs font-bold text-slate-500 uppercase tracking-wide block mb-2">Required Evidence Uploads</label>
                           <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                             {[
                               { id: 'proofReceipt', label: 'Receipt', icon: FileText },
                               { id: 'proofGaugeBeforeRefuel', label: 'Gauge Before Refuel', icon: History },
                               { id: 'proofGaugeAfterRefuel', label: 'Gauge After Refuel', icon: Gauge },
                               { id: 'proofGaugeCurrent', label: 'Gauge Current', icon: Camera },
                             ].map((item) => (
                               <div key={item.id} className="relative group">
                                 <input 
                                   type="file" 
                                   id={`file-${item.id}`}
                                   accept="image/*"
                                   className="hidden" 
                                   onChange={(e) => handleVerificationImageUpload(item.id as keyof SiteManagerVerification, e.target.files?.[0])}
                                 />
                                 <label htmlFor={`file-${item.id}`} className={`
                                   flex flex-col items-center justify-center aspect-square rounded-lg border-2 border-dashed cursor-pointer transition-all
                                   ${verificationForm[item.id as keyof SiteManagerVerification] 
                                      ? 'border-green-300 bg-green-50' 
                                      : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'}
                                 `}>
                                    {verificationForm[item.id as keyof SiteManagerVerification] ? (
                                      <div className="w-full h-full relative overflow-hidden rounded-lg">
                                        <img 
                                          src={verificationForm[item.id as keyof SiteManagerVerification] as string} 
                                          className="w-full h-full object-cover opacity-80"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                                           <Check className="text-white drop-shadow-md" size={24} />
                                        </div>
                                      </div>
                                    ) : (
                                      <>
                                        <item.icon size={20} className="text-slate-400 mb-1" />
                                        <span className="text-[10px] text-slate-500 text-center px-1 leading-tight">{item.label}</span>
                                      </>
                                    )}
                                 </label>
                               </div>
                             ))}
                           </div>
                         </div>
                      </div>
                    )}

                    {/* VIEW MODE: Logistics or View Only */}
                    {selectedRequest.siteManagerVerification && (
                       <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                          
                          {/* Header */}
                          <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2">
                             <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                  <Check size={14} /> 
                                </div>
                                <h4 className="font-bold text-slate-800 text-sm">Site Manager Verification</h4>
                             </div>
                             <span className="text-xs text-slate-400 font-mono">
                                {new Date(selectedRequest.siteManagerVerification.timestamp).toLocaleDateString()}
                             </span>
                          </div>

                          {/* Efficiency & Consumption Analysis */}
                          {(() => {
                            const verification = selectedRequest.siteManagerVerification!;
                            const usageDelta = verification.currentOdometer - verification.lastRefuelOdometer;
                            const equipmentDef = getEquipmentDef(selectedRequest.equipmentName);
                            
                            let computedFuelUsed = 0;
                            let fuelPerBar = 0;
                            let fuelStart = 0;
                            let fuelEnd = 0;
                            let maxBars = equipmentDef ? equipmentDef.totalGaugeBars : 10;

                            if (equipmentDef && equipmentDef.totalGaugeBars > 0) {
                                fuelPerBar = equipmentDef.tankCapacity / equipmentDef.totalGaugeBars;
                                // Formula: Fuel Used = (Before + Added) - Current
                                fuelStart = (verification.lastRefuelGaugeBars * fuelPerBar) + verification.lastRefuelQuantity;
                                fuelEnd = verification.currentGaugeBars * fuelPerBar;
                                computedFuelUsed = fuelStart - fuelEnd;
                            }
                            
                            let efficiencyUnit = equipmentDef ? equipmentDef.efficiencyUnit : EfficiencyUnit.L_PER_HR;
                            let standardEfficiency = equipmentDef ? equipmentDef.standardEfficiency : 0;
                            let isValidCalc = usageDelta > 0 && computedFuelUsed > 0 && equipmentDef;
                            let actualEfficiency = 0;
                            let isHighConsumption = false;
                            let deviation = 0;

                            if (isValidCalc && equipmentDef) {
                                if (equipmentDef.efficiencyUnit === EfficiencyUnit.KM_PER_L) {
                                  // Higher Km/L is better
                                  actualEfficiency = usageDelta / computedFuelUsed;
                                  isHighConsumption = actualEfficiency < (standardEfficiency * 0.8); 
                                  deviation = ((actualEfficiency - standardEfficiency) / standardEfficiency) * 100;
                                } else {
                                  // Lower L/hr is better
                                  actualEfficiency = computedFuelUsed / usageDelta;
                                  isHighConsumption = actualEfficiency > (standardEfficiency * 1.2);
                                  deviation = ((actualEfficiency - standardEfficiency) / standardEfficiency) * 100;
                                }
                            }
                            
                            return (
                              <div className={`rounded-lg p-4 border transition-colors ${isHighConsumption ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200'}`}>
                                <h5 className="text-xs font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                                  <TrendingUp size={14} /> Efficiency Analysis
                                </h5>
                                <div className="grid grid-cols-3 gap-4">
                                   <div className="text-center border-r border-slate-100 last:border-0">
                                     <p className="text-xs text-slate-400 mb-1">Operated</p>
                                     <p className="font-bold text-slate-800">
                                       {usageDelta.toLocaleString()} 
                                       <span className="text-[10px] font-normal text-slate-400 ml-1">
                                         {equipmentDef?.efficiencyUnit === EfficiencyUnit.KM_PER_L ? 'km' : 'hrs'}
                                       </span>
                                     </p>
                                   </div>
                                   <div className="text-center border-r border-slate-100 last:border-0 group relative cursor-help">
                                     <p className="text-xs text-slate-400 mb-1 flex items-center justify-center gap-1">
                                        Fuel Used (Calc) <Calculator size={10} />
                                     </p>
                                     <p className="font-bold text-slate-800">
                                        {isValidCalc ? computedFuelUsed.toFixed(1) : '---'} 
                                        <span className="text-[10px] font-normal text-slate-400 ml-1">L</span>
                                     </p>
                                     
                                     {/* Tooltip for formula explanation */}
                                     {isValidCalc && (
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-slate-800 text-white text-[10px] rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                                            <div className="font-bold mb-1 border-b border-slate-700 pb-1">Calculated Consumption</div>
                                            <div className="flex justify-between"><span>Start Vol:</span> <span>{fuelStart.toFixed(0)}L</span></div>
                                            <div className="flex justify-between"><span>End Vol:</span> <span>{fuelEnd.toFixed(0)}L</span></div>
                                            <div className="mt-1 text-slate-400 italic">Vol = Gauge × (Cap/Bars)</div>
                                        </div>
                                     )}
                                   </div>
                                   <div className="text-center">
                                     <p className="text-xs text-slate-400 mb-1">Efficiency</p>
                                     {isValidCalc ? (
                                        <div className="flex flex-col items-center justify-center h-full">
                                            <div className={`flex items-center gap-1 font-bold ${isHighConsumption ? 'text-red-600' : 'text-green-600'}`}>
                                                {actualEfficiency.toFixed(2)} <span className="text-[9px]">{efficiencyUnit}</span>
                                            </div>
                                            <span className="text-[9px] text-slate-400 mt-0.5">
                                              Std: {standardEfficiency} ({deviation > 0 ? '+' : ''}{deviation.toFixed(0)}%)
                                            </span>
                                        </div>
                                     ) : (
                                        <span className="text-xs text-slate-300">N/A</span>
                                     )}
                                   </div>
                                </div>
                              </div>
                            );
                          })()}

                          {/* Basic Data Grid */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-2 text-sm">
                              <div>
                                <span className="text-xs text-slate-400 block">Supplier</span>
                                <span className="font-medium text-slate-700 truncate block" title={selectedRequest.siteManagerVerification.supplierName}>
                                  {selectedRequest.siteManagerVerification.supplierName}
                                </span>
                              </div>
                              <div>
                                <span className="text-xs text-slate-400 block">Last Date</span>
                                <span className="font-medium text-slate-700">{selectedRequest.siteManagerVerification.lastRefuelDate}</span>
                              </div>
                              <div>
                                <span className="text-xs text-slate-400 block">Odometer (Prev)</span>
                                <span className="font-medium text-slate-700">{selectedRequest.siteManagerVerification.lastRefuelOdometer}</span>
                              </div>
                              <div>
                                <span className="text-xs text-slate-400 block">Odometer (Curr)</span>
                                <span className="font-medium text-slate-700">{selectedRequest.siteManagerVerification.currentOdometer}</span>
                              </div>
                          </div>
                          
                          {/* Gauges */}
                          <div className="grid grid-cols-2 gap-4 bg-white p-3 rounded border border-slate-100">
                            {(() => {
                                const maxBars = getEquipmentDef(selectedRequest.equipmentName)?.totalGaugeBars || 10;
                                return (
                                <>
                                  <div>
                                    <span className="text-xs text-slate-400 block mb-1 flex justify-between">
                                        <span>Gauge (Before Last Refuel)</span>
                                        <span>{selectedRequest.siteManagerVerification?.lastRefuelGaugeBars}/{maxBars}</span>
                                    </span>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-slate-400" 
                                            style={{ width: `${((selectedRequest.siteManagerVerification?.lastRefuelGaugeBars || 0) / maxBars) * 100}%` }} 
                                        />
                                    </div>
                                  </div>
                                  <div>
                                    <span className="text-xs text-slate-400 block mb-1 flex justify-between">
                                        <span>Gauge (Current)</span>
                                        <span>{selectedRequest.siteManagerVerification?.currentGaugeBars}/{maxBars}</span>
                                    </span>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-indigo-500" 
                                            style={{ width: `${((selectedRequest.siteManagerVerification?.currentGaugeBars || 0) / maxBars) * 100}%` }} 
                                        />
                                    </div>
                                  </div>
                                </>
                                );
                            })()}
                          </div>

                          {/* Proof Images */}
                          <div className="space-y-2">
                             <span className="text-xs font-bold text-slate-500 uppercase">Attached Proofs</span>
                             <div className="grid grid-cols-4 gap-2">
                               {[
                                 { img: selectedRequest.siteManagerVerification.proofReceipt, label: 'Receipt' },
                                 { img: selectedRequest.siteManagerVerification.proofGaugeBeforeRefuel, label: 'Gauge (Pre)' },
                                 { img: selectedRequest.siteManagerVerification.proofGaugeAfterRefuel, label: 'Gauge (Post)' },
                                 { img: selectedRequest.siteManagerVerification.proofGaugeCurrent, label: 'Gauge (Now)' }
                               ].map((proof, idx) => (
                                 <div key={idx} className="aspect-square rounded-lg border border-slate-200 bg-white p-1 relative group">
                                    {proof.img ? (
                                       <a href={proof.img} target="_blank" rel="noreferrer" className="block w-full h-full">
                                          <img src={proof.img} className="w-full h-full object-cover rounded" alt={proof.label} />
                                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition rounded flex items-end p-1">
                                             <span className="text-[9px] font-medium bg-white/90 px-1 rounded text-slate-700 shadow-sm">{proof.label}</span>
                                          </div>
                                       </a>
                                    ) : (
                                       <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-300 bg-slate-50 rounded italic">
                                          Missing
                                       </div>
                                    )}
                                 </div>
                               ))}
                             </div>
                          </div>
                       </div>
                    )}

                    {/* Status Timeline */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2 block">Status Timeline</label>
                      <div className="bg-white border border-slate-200 rounded-lg p-4">
                        <div className="mb-4 flex items-center gap-2">
                           <StatusBadge status={selectedRequest.status} />
                        </div>

                        <div className="space-y-4 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                            {selectedRequest.approvalHistory.map((hist, idx) => (
                              <div key={idx} className="relative pl-10 group">
                                  <div className={`absolute left-3 top-1 w-4 h-4 rounded-full border-2 border-white z-10 shadow-sm ${
                                    hist.action === 'CREATED' ? 'bg-slate-400' :
                                    hist.action === 'APPROVED' ? 'bg-green-500' : 'bg-red-500'
                                  }`} />
                                  <div className="text-sm">
                                    <div className="font-medium text-slate-900">{hist.role.replace('_', ' ')}</div>
                                    <div className="text-xs text-slate-500 mt-0.5">
                                      Action: <span className={`font-semibold ${
                                        hist.action === 'APPROVED' ? 'text-green-600' : 
                                        hist.action === 'REJECTED' ? 'text-red-600' : 'text-slate-600'
                                      }`}>{hist.action}</span>
                                    </div>
                                    <div className="text-[10px] text-slate-400 mt-1">{new Date(hist.timestamp).toLocaleString()}</div>
                                  </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-6 border-t border-slate-100 bg-slate-50 flex flex-col-reverse sm:flex-row justify-end gap-3 sticky bottom-0 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <button 
                  onClick={() => setSelectedRequest(null)}
                  className="w-full sm:w-auto px-4 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition active:bg-slate-100"
                >
                  Close
                </button>
                
                {canAct(selectedRequest) && (
                  <>
                    <button 
                      onClick={() => handleApproval(selectedRequest.id, false)}
                      className="w-full sm:w-auto px-4 py-2.5 bg-white border border-red-200 text-red-700 font-medium rounded-lg hover:bg-red-50 transition flex items-center justify-center gap-2 active:bg-red-100"
                    >
                      <X size={18} />
                      Reject
                    </button>
                    <button 
                      onClick={() => handleApproval(selectedRequest.id, true)}
                      disabled={currentRole === UserRole.SITE_MANAGER && !isVerificationComplete()}
                      className={`w-full sm:w-auto px-6 py-2.5 font-medium rounded-lg transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 active:bg-indigo-800 ${
                        currentRole === UserRole.SITE_MANAGER && !isVerificationComplete()
                          ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                          : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                    >
                      <Check size={18} />
                      {currentRole === UserRole.SITE_MANAGER ? 'Verify & Approve' : 'Approve Request'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}