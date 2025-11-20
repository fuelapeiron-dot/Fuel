import React from 'react';
import { FuelRequest, RequestStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Droplet, CheckCircle, Clock } from 'lucide-react';

interface StatsProps {
  requests: FuelRequest[];
}

export const Stats: React.FC<StatsProps> = ({ requests }) => {
  const totalFuel = requests.reduce((sum, r) => sum + r.quantity, 0);
  const pendingCount = requests.filter(r => r.status !== RequestStatus.APPROVED && r.status !== RequestStatus.REJECTED).length;
  const approvedCount = requests.filter(r => r.status === RequestStatus.APPROVED).length;
  
  // Calculate project distribution
  const projectMap = new Map<string, number>();
  requests.forEach(r => {
    projectMap.set(r.projectName, (projectMap.get(r.projectName) || 0) + r.quantity);
  });
  const projectData = Array.from(projectMap.entries())
    .map(([name, value]) => ({ name, value }))
    .slice(0, 5);

  const StatCard = ({ icon: Icon, colorClass, bgClass, label, value, subtext }: any) => (
    <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4 transition-transform hover:scale-[1.01]">
      <div className={`w-12 h-12 rounded-full ${bgClass} flex items-center justify-center ${colorClass} shrink-0`}>
        <Icon size={24} />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-slate-500 font-medium truncate">{label}</p>
        <h3 className="text-2xl font-bold text-slate-900 truncate">{value}</h3>
        {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
      <StatCard 
        icon={Droplet} 
        bgClass="bg-blue-100" 
        colorClass="text-blue-600" 
        label="Total Fuel" 
        value={`${totalFuel.toLocaleString()} L`}
      />
      
      <StatCard 
        icon={Clock} 
        bgClass="bg-yellow-100" 
        colorClass="text-yellow-600" 
        label="Pending" 
        value={pendingCount}
      />

      <StatCard 
        icon={CheckCircle} 
        bgClass="bg-green-100" 
        colorClass="text-green-600" 
        label="Approved" 
        value={approvedCount}
      />

      {/* Charts Row - Spanning full width in 3-col grid */}
      <div className="col-span-1 sm:col-span-2 lg:col-span-3 bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[320px]">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Fuel by Project (Top 5)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projectData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} tick={{fontSize: 12}} tickFormatter={(val) => val.length > 20 ? `${val.substring(0,20)}...` : val} />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};