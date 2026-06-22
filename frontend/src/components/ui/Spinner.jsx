export default function Spinner({ size = 'md' }) {
  const dim = size === 'sm' ? 'h-5 w-5' : size === 'lg' ? 'h-10 w-10' : 'h-7 w-7';

  return (
    <div className={`${dim} border-2 border-brand-100 border-t-brand-600 rounded-full animate-spin`} />
  );
}
