import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Envelope, Lock, User, WarningCircle, CheckCircle, Ticket, ArrowLeft } from '@phosphor-icons/react';
import { authAPI } from '../services/api';
import { motion, AnimatePresence } from 'motion/react';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu không khớp');
      return;
    }

    if (formData.password.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự');
      return;
    }

    setLoading(true);

    try {
      await authAPI.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      setSuccess('Đăng ký thành công! Đang chuyển sang trang đăng nhập...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Lỗi đăng ký. Vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface min-h-screen relative flex items-center justify-center py-20 px-6 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/img/Blade Runner.jpg" 
          className="w-full h-full object-cover opacity-20 blur-xl scale-110" 
          alt="Background" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-elevated/60 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 lg:p-12 shadow-2xl"
        >
          {/* Logo & Header */}
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 bg-brand rounded-2xl flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform">
                <Ticket size={28} weight="fill" className="text-white" />
              </div>
            </Link>
            <h1 className="text-3xl font-display font-bold text-white tracking-tight">Tạo Tài Khoản</h1>
            <p className="text-white/40 mt-2 text-sm">Gia nhập cộng đồng CGV Cinema ngay hôm nay</p>
          </div>

          {/* Status Messages */}
          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 mb-8 flex items-start gap-3 overflow-hidden"
              >
                <CheckCircle size={20} weight="fill" className="text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-emerald-500 text-xs font-bold leading-relaxed uppercase tracking-wider">{success}</p>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-brand/10 border border-brand/20 rounded-2xl p-4 mb-8 flex items-start gap-3 overflow-hidden"
              >
                <WarningCircle size={20} weight="fill" className="text-brand shrink-0 mt-0.5" />
                <p className="text-brand text-xs font-bold leading-relaxed uppercase tracking-wider">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Tên người dùng</label>
              <div className="relative group">
                <User size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-white/10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Email</label>
              <div className="relative group">
                <Envelope size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-white/10"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Mật Khẩu</label>
                <div className="relative group">
                  <Lock size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-white/10"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Xác nhận</label>
                <div className="relative group">
                  <Lock size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-4 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-white/10"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-2xl font-bold text-sm tracking-widest uppercase transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 ${
                loading 
                  ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                  : 'bg-brand text-white shadow-brand/20 hover:bg-brand-dark'
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                'TẠO TÀI KHOẢN'
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-10 text-center">
            <p className="text-white/40 text-sm">
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-brand font-bold hover:underline underline-offset-4">
                Đăng nhập ngay
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Back Link */}
        <Link to="/" className="mt-8 flex items-center justify-center gap-2 text-white/40 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest group">
          <ArrowLeft size={16} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
          QUAY LẠI TRANG CHỦ
        </Link>
      </div>
    </div>
  );
}