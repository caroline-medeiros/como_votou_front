'use client';
import { Card, Photo, Info, Name, Party, VoteBadge } from "../DeputyCard/styles";

interface DeputyProps {
  name: string;
  photoUrl: string;
  party: string;
  state: string;
  vote: 'Sim' | 'Não' | 'Abstenção' | string;
}

export default function DeputyCard({ name, photoUrl, party, state, vote }: DeputyProps) {
  return (
    <Card>
      <Photo src={photoUrl} alt={name} />
      <Info>
        <Name>{name}</Name>
        <Party>{party} - {state}</Party>
      </Info>
      <VoteBadge vote={vote}>{vote}</VoteBadge>
    </Card>
  );
}