import { Phone, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import { SITE } from '../config/site.js';

export function TrustBar() {
  const items = [
    { icon: Phone, label: 'Pagamento combinado via WhatsApp' },
    { icon: Truck, label: `Entrega em todo o país` },
    { icon: RotateCcw, label: `Devolução em ${SITE.returnPolicyDays} dias` },
    { icon: ShieldCheck, label: 'Dados protegidos e encriptados' },
  ];
  return (
    <div className="text-white text-xs" style={{ background: 'var(--ink)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-2 flex items-center gap-6 overflow-x-auto no-scrollbar">
        {items.map((it) => (
          <span key={it.label} className="flex items-center gap-1.5 whitespace-nowrap opacity-90">
            <it.icon size={12} /> {it.label}
          </span>
        ))}
      </div>
    </div>
  );
}
