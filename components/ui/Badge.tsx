interface BadgeProps {
  label: string
  variant?: 'category' | 'discount' | 'stock'
}

export function Badge({ label, variant = 'category' }: BadgeProps) {
  const styles = {
    category: 'bg-[#EDE9FE] text-[#7C3AED] border border-[#DDD6FE]',
    discount: 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]',
    stock: 'bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0]',
  }

  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5
        text-xs font-medium tracking-wide uppercase
        rounded-md ${styles[variant]}
      `}
    >
      {label}
    </span>
  )
}