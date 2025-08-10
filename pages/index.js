import Link from 'next/link';
export default function Home() {
  return (
    <div style={{fontFamily:'Inter, Arial, sans-serif', padding:40, textAlign:'center'}}>
      <h1 style={{color:'#0077B6'}}>Wave — Ride the Deals</h1>
      <p>Welcome — If you see this page, Vercel is correctly serving the project root.</p>
      <p><Link href="/products"><a style={{color:'#E63946', fontWeight:600}}>Go to Products</a></Link></p>
    </div>
  )
}
