import logo from '../../assets/images/logo.png';

export default function Logo({ size = 44, text = true, divider = false, light = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <img src={logo} width={size} height={size} alt="LPU logo" className="rounded-full bg-white shadow-sm ring-4 ring-brand/15" />
      {divider && <span className="h-9 w-px bg-line" />}
      {text && (
        <span className="leading-tight">
          <b className={`block text-lg font-bold tracking-tight ${light ? 'text-white' : ''}`}>LPU WorkLink</b>
          <small className={`text-xs ${light ? 'text-white/80' : 'text-muted'}`}>Campus Jobs Portal</small>
        </span>
      )}
    </span>
  );
}
