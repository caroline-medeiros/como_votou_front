'use client';
import Link from "next/link";
import { Badge, Card, Container, DateText, Description } from "./styles";

interface Voting {
  id: number;
  description: string;
  result: string;
  datetime: string;
}

export default function VotingList({ votings }: { votings: Voting[] }) {
  return (
    <Container>
      {votings.map((voting) => (
        <Link key={voting.id} href={`/votings/${voting.id}`} style={{ textDecoration: 'none' }}>
          <Card result={voting.result}>
            <Badge result={voting.result}>{voting.result}</Badge>
            <DateText suppressHydrationWarning>
              {new Date(voting.datetime).toLocaleDateString('pt-BR')}
            </DateText>
            <Description>{voting.description}</Description>
          </Card>
        </Link>
      ))}
    </Container>
  );
}