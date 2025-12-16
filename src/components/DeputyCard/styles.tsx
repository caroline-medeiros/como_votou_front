import styled from '@emotion/styled';

export const Card = styled.div`
  display: flex;
  align-items: center;
  background: white;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  gap: 15px;
`;

export const Photo = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #eee;
`;

export const Info = styled.div`
  flex: 1;
`;

export const Name = styled.h3`
  font-size: 0.95rem;
  margin: 0;
  color: #333;
`;

export const Party = styled.span`
  font-size: 0.8rem;
  color: #777;
`;

export const VoteBadge = styled.span<{ vote: string }>`
  font-size: 0.8rem;
  font-weight: bold;
  padding: 4px 10px;
  border-radius: 20px;
  // Lógica simples de cor baseada no voto
  color: ${props => props.vote === 'Sim' ? '#27ae60' : props.vote === 'Não' ? '#c0392b' : '#7f8c8d'};
  background: ${props => props.vote === 'Sim' ? '#e9f7ef' : props.vote === 'Não' ? '#f9e79f' : '#f2f3f4'};
`;