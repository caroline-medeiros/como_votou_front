'use client';
import Link from 'next/link';
import { HeroContainer, Content, Badge, Title, MetaData, Button } from './styles';

interface Voting {
  id: number;
  description: string;
  result: string;
  datetime: string;
  news_title?: string;
  summary?: string;
}

export default function Hero({ voting }: { voting: Voting | undefined }) {
  if (!voting) return null;

  return (
    <HeroContainer result={voting.result}>
      <Content>
        <Badge>Destaque: {voting.result}</Badge>
        <Title>{voting.news_title || voting.description}</Title>
        {voting.summary && (
          <p style={{ fontSize: '1.2rem', marginBottom: '20px', opacity: 0.9, lineHeight: 1.5 }}>
            {voting.summary}
          </p>
        )}

        <MetaData suppressHydrationWarning>
          Votação em {new Date(voting.datetime).toLocaleDateString('pt-BR')}
        </MetaData>

        <Link href={`/votings/${voting.id}`} style={{ textDecoration: 'none' }}>
          <Button>Ver votos</Button>
        </Link>
      </Content>
    </HeroContainer>
  );
}