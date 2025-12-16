import VotingList from "../components/VotingList";

const titleStyle = {
  textAlign: 'center' as const,
  color: '#333',
  margin: '40px 0',
  fontFamily: 'sans-serif'
};

async function getVotings() {
  const res = await fetch('http://localhost:3000/votings', {
    cache: 'no-store'
  });

  if (!res.ok) {
    throw new Error('Falha ao buscar votações');
  }

  return res.json();
}

export default async function Home() {
  const votings = await getVotings();

  return (
    <main>
      <h1 style={titleStyle}>🏛️ Como Votou?</h1>
      <VotingList votings={votings} />
    </main>
  );
}