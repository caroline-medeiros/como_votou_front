import DeputyCard from "@/components/DeputyCard";

async function getVotingDetails(id: string) {
  // Agora o ID chegará corretamente como string
  const res = await fetch(`http://localhost:3000/votings/${id}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    // Se a API retornar 404 ou erro, caímos aqui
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
  // console.log("DADOS QUE CHEGARAM DO RAILS:", JSON.stringify(voting, null, 2));
  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ marginBottom: '20px' }}>{voting.description}</h1>

      <div style={{ display: 'grid', gridTemplateRows: '100px 100px', gap: '10px' }}>
        {voting.votes?.map((vote: any) => (
          <DeputyCard
            key={vote.id || Math.random()}
            name={vote.deputy.name}
            photoUrl={vote.deputy.photo_url}
            party={vote.deputy.party.acronym}
            state={vote.deputy.state}
            vote={vote.vote_type}
          />
        ))}
      </div>

      {(!voting.votes || voting.votes.length === 0) && (
        <p style={{ color: '#666' }}>Nenhum voto registrado ou dados indisponíveis.</p>
      )}
    </main>
  );
}