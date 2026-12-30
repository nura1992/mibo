
export function formatCurrency(n){ return '₦'+Number(n||0).toLocaleString() }
export function uid(p='id'){ return p+'-'+Math.random().toString(36).slice(2,8).toUpperCase()+'-'+Date.now().toString(36).slice(2,6) }
