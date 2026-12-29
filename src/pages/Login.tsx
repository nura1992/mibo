import { Link, useNavigate } from 'react-router-dom'
import { Card, Button, Input, Label } from '../components/ui'
import { ShieldCheck } from 'lucide-react'
import { useState } from 'react'

export default function Login() {
  const nav = useNavigate()
  const [email,setEmail]=useState('tola@bulkmart.ng')
  const [pwd,setPwd]=useState('••••••••')
  return (
    <div className="min-h-screen bg-soft flex items-center justify-center p-6">
      <div className="w-full max-w-[980px] grid lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block">
          <img src="/assets/primary-logo.png" alt="MIBO" className="w-16 h-16 rounded-2xl" />
          <h1 className="mt-6 text-4xl font-black tracking-tight text-navy leading-none">Sign in to<br/>your workspace</h1>
          <p className="mt-4 text-muted">Tenant-isolated. Branch-scoped. Every action is permission-checked and audited. Offline queue syncs when you’re back online.</p>
          <div className="mt-8 bg-white border rounded-2xl p-4 flex gap-3">
            <ShieldCheck className="text-teal shrink-0"/>
            <div className="text-sm"><div className="font-semibold text-navy">Demo accounts</div><div className="text-muted">Owner: owner@bulkmart.ng • Manager: manager@bulkmart.ng • Cashier: tola@bulkmart.ng • Accountant: acct@bulkmart.ng (password: demo123)</div></div>
          </div>
          <Link to="/" className="mt-6 inline-block text-sm font-semibold text-teal hover:underline">← Back to website</Link>
        </div>
        <Card className="p-6 md:p-8">
          <div className="lg:hidden flex items-center gap-3 mb-6">
            <img src="/assets/primary-logo.png" className="w-10 h-10 rounded-xl" alt="MIBO" />
            <div><div className="font-black text-navy">MANAB-IBO</div><div className="text-xs text-muted">INTELLIGENT BUSINESS OPERATIONS</div></div>
          </div>
          <h2 className="text-xl font-black text-navy">Welcome back</h2>
          <p className="text-sm text-muted">Choose your workspace and branch after sign-in.</p>
          <form onSubmit={e=>{e.preventDefault(); nav('/app')}} className="mt-6 space-y-4">
            <div><Label>Email</Label><Input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@business.ng" /></div>
            <div><Label>Password</Label><Input type="password" value={pwd} onChange={e=>setPwd(e.target.value)} /></div>
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2"><input type="checkbox" defaultChecked/> Remember device</label>
              <a href="#" className="text-teal font-semibold">Forgot password?</a>
            </div>
            <Button type="submit" className="w-full" size="lg">Sign in → Dashboard</Button>
            <div className="text-xs text-center text-muted">Protected by tenant isolation, RBAC and audit log. <a className="text-teal" href="#">Privacy</a> • <a className="text-teal" href="#">Terms</a></div>
          </form>
          <div className="mt-6 p-3 bg-soft border rounded-xl text-xs text-muted">
            New business? <Link to="/onboarding" className="text-navy font-bold hover:underline">Create workspace → onboarding (business profile, branch, catalogue, test sale)</Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
