import { useState } from 'react';
import { 
  MagnifyingGlass, 
  Trash,
  PencilSimple,
  ShieldCheck,
  UserCircle
} from '@phosphor-icons/react';
import AdminHeader from '../../components/admin/AdminHeader';


export default function UserManagement() {
  const [users] = useState([
    { id: 1, name: 'Nguyễn Văn A', email: 'vana@gmail.com', role: 'User', joinDate: '12/05/2024', status: 'Active' },
    { id: 2, name: 'Trần Thị B', email: 'thib@gmail.com', role: 'User', joinDate: '10/05/2024', status: 'Active' },
    { id: 3, name: 'Lê Văn C', email: 'vanc@gmail.com', role: 'Admin', joinDate: '01/05/2024', status: 'Active' },
  ]);

  return (
    <div className="pb-20">
      <AdminHeader title="Quản Lý Người Dùng" />

      <div className="p-10 space-y-8">
        <div className="flex justify-between items-center">
          <div className="relative w-96 group">
            <MagnifyingGlass size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Tìm kiếm theo tên hoặc email..."
              className="w-full bg-surface-elevated border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all shadow-xl"
            />
          </div>
        </div>

        <div className="bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Người dùng</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Vai trò</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Ngày tham gia</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Trạng thái</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user) => (
                <tr key={user.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                        <UserCircle size={28} weight="duotone" />
                      </div>
                      <div>
                        <p className="text-white font-bold mb-1">{user.name}</p>
                        <p className="text-white/20 text-xs font-medium">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      {user.role === 'Admin' && <ShieldCheck size={16} className="text-brand" weight="fill" />}
                      <span className={`text-xs font-bold uppercase tracking-widest ${user.role === 'Admin' ? 'text-brand' : 'text-white/40'}`}>
                        {user.role}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-white/40 text-sm font-medium">{user.joinDate}</td>
                  <td className="px-8 py-6">
                    <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
                      {user.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-end gap-3">
                      <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-brand hover:text-white transition-all">
                        <PencilSimple size={18} weight="bold" />
                      </button>
                      <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-rose-500/10 hover:text-rose-500 transition-all">
                        <Trash size={18} weight="bold" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
