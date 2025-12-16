import styled from '@emotion/styled';

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
`;

export const Card = styled.div<{ result: string }>`
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border-left: 5px solid ${props => props.result === 'Aprovada' ? '#2ecc71' : '#e74c3c'};
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.15);
  }
`;

export const DateText = styled.span`
  font-size: 0.85rem;
  color: #666;
  display: block;
  margin-bottom: 8px;
`;

export const Badge = styled.span<{ result: string }>`
  background-color: ${props => props.result === 'Aprovada' ? '#e8f8f5' : '#fdedec'};
  color: ${props => props.result === 'Aprovada' ? '#27ae60' : '#c0392b'};
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: bold;
  float: right;
`;

export const Description = styled.p`
  color: #2c3e50;
  line-height: 1.5;
  font-size: 1rem;
`;