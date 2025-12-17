import Link from "next/link";
import DeputyCard from "@/components/DeputyCard";

type Vote = {
  vote_type: string;
  deputy?: {
    name: string;
    photo_url: string;
    party?: {
      acronym: string;
    };
    state: string;
  };
};

async function getVotingDetails(id: string) {
  const res = await fetch(`http://localhost:3000/votings/${id}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    throw new Error(`Erro ao carregar votação: ${res.status}`);
  }

  return res.json();
}

type Props = {
  params: Promise<{ id: string }>
}

export default async function VotingDetailsPage({ params }: Props) {
  const { id } = await params;
  const voting = await getVotingDetails(id);
  const votes = voting.votes || [];

  // --- LÓGICA NOVA: CONTAR VOTOS ---
  const summary = {
    sim: votes.filter((v: Vote) => v.vote_type === 'Sim').length,
    nao: votes.filter((v: Vote) => v.vote_type === 'Não').length,
    outros: votes.filter((v: Vote) => v.vote_type !== 'Sim' && v.vote_type !== 'Não').length,
    total: votes.length
  };

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <Link href="/" style={{ textDecoration: 'none', color: '#666', marginBottom: '20px', display: 'inline-block' }}>
        ← Voltar para Home
      </Link>

      <h1 style={{ marginBottom: '10px' }}>{voting.description}</h1>
      <p style={{ color: '#777', marginBottom: '30px' }}>
        Data: {new Date(voting.datetime).toLocaleDateString('pt-BR')}
      </p>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <SummaryCard color="#e9f7ef" textColor="#27ae60" label="Sim" count={summary.sim} />
        <SummaryCard color="#fdedec" textColor="#c0392b" label="Não" count={summary.nao} />
        <SummaryCard color="#f4f6f7" textColor="#7f8c8d" label="Outros/Abs" count={summary.outros} />
        <SummaryCard color="#ebf5fb" textColor="#2980b9" label="Total" count={summary.total} />
      </div>

      <div style={{ display: 'grid', gap: '10px' }}>
        {votes.map((vote: Vote, index: number) => (
          <DeputyCard
            key={index}
            name={vote.deputy?.name}
            photoUrl={vote.deputy?.photo_url}
            party={vote.deputy?.party?.acronym}
            state={vote.deputy?.state}
            vote={vote.vote_type}
          />
        ))}
      </div>
    </main>
  );
}

function SummaryCard({ color, textColor, label, count }: { color: string; textColor: string; label: string; count: number }) {
  return (
    <div style={{
      background: color,
      color: textColor,
      padding: '15px 25px',
      borderRadius: '8px',
      fontWeight: 'bold',
      flex: 1,
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    }}>
      <div style={{ fontSize: '1.5rem' }}>{count}</div>
      <div style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>{label}</div>
    </div>
  )
}