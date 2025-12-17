import Hero from "@/components/Hero";
import VotingList from "@/components/VotingList";


async function getVotings() {
  const res = await fetch('http://localhost:3000/votings', {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Falha ao buscar votações');
  return res.json();
}

export default async function Home() {
  const votingsData = await getVotings();
  const votings = Array.isArray(votingsData) ? votingsData : [];
  const priorityTerms = ['6x1', 'Reforma', 'PEC'];

  let featuredVoting = votings.find((v: any) =>
    priorityTerms.some(term => v.description.toLowerCase().includes(term.toLowerCase()))
  );

  if (!featuredVoting && votings.length > 0) {
    featuredVoting = votings[0];
  }

  const otherVotings = votings.filter((v: any) => v.id !== featuredVoting?.id);

  return (
    <main>
      <Hero voting={featuredVoting} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>
          Outras Votações
        </h2>

        <VotingList votings={otherVotings} />

        {otherVotings.length === 0 && (
          <p style={{ color: '#666' }}>Nenhuma outra votação encontrada.</p>
        )}
      </div>
    </main>
  );
}