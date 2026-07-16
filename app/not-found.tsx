import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
      <div>
        <p className="eyebrow">404</p>
        <h1 style={{ fontFamily: 'Lora, serif', fontSize: 'clamp(42px, 8vw, 84px)', fontWeight: 400, margin: '14px 0' }}>Rota não encontrada.</h1>
        <Link href="/pt" className="button button-light">Voltar para Boat Net</Link>
      </div>
    </main>
  )
}
