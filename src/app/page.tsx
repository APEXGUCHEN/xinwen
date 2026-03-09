'use client'
import Image from "next/image";
import { useState } from 'react'
import { BookOpenCheck } from 'lucide-react'
import Card from './components/Card'
import { toast } from "sonner"


export default function Home() {
  const [email, setEmail] = useState('')
  const handleSearch = () => {
    fetch('api/subscribe', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }).then(res => res.json()).then(data => {
      console.log(data);
      if (data.error) {
        toast.error(data.error)
      }else{
        toast.success('Subscribed successfully')
      }
    }).catch(err=>{
      toast.error(err)
    }).finally(()=>{
      setEmail('')
    })
  }
  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-8 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <BookOpenCheck />
          <h1 className="text-2xl font-bold">Daily News</h1>
        </div>
        <nav className="flex items-center gap-6">
          <a href="/" className="hover:text-gray-500">About</a>
          <a href="/" className="hover:text-gray-500">Contact</a>
        </nav>
      </header>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-6">Welcome to Daily News</h2>
          <p className="text-gl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Get the latest news and updates from around the world.
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" className="w-full max-w-2xl p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button onClick={handleSearch} className="bg-black text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">Search</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          <Card title="AI" description="Stay ahead of the curve with our daily AI newsletter. Get the latest breakthroughs, industry news, and ethical insights delivered straight to your inbox." />
          <Card title="Startups" description="Bussiness news and insights in the world ofstartups. Stay updated with the latestdevelopments and trends in startups." />
          <Card title="Tech" description="Latest news and insights in the world of tech.Stay updated with the latest developmentsand trends in tech." />
        </div>
      </div>
    </div>
  );
}
