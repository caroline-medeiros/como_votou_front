import styled from '@emotion/styled';

const getTheme = (result: string) => {
  if (result === 'Aprovada') {
    return { from: '#145A32', to: '#27AE60' };
  }
  if (result === 'Rejeitada') {
    return { from: '#641E16', to: '#C0392B' };
  }
  return { from: '#283747', to: '#5D6D7E' };
};

export const HeroContainer = styled.div<{ result: string }>`
  /* Ocupa 60% da altura da tela ou no mínimo 450px */
  height: 60vh;
  min-height: 450px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center; /* Centraliza verticalmente */
  padding: 40px;
  color: white;
  overflow: hidden;
  border-radius: 0 0 16px 16px; // Um charme arredondado embaixo
  margin-bottom: 40px;

  /* O fundo mágico dinâmico */
  background: linear-gradient(
    135deg,
    ${props => getTheme(props.result).from} 0%,
    ${props => getTheme(props.result).to} 100%
  );

  /* Uma camada escura por cima para o texto "saltar" */
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.4); /* 40% de preto transparente */
    z-index: 1;
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 2; /* Fica por cima da camada escura */
  max-width: 800px;
  animation: fadeUp 0.8s ease-out;

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export const Badge = styled.span`
  display: inline-block;
  background: rgba(255,255,255,0.2);
  backdrop-filter: blur(10px);
  padding: 6px 12px;
  border-radius: 4px;
  font-weight: bold;
  text-transform: uppercase;
  font-size: 0.9rem;
  margin-bottom: 16px;
  letter-spacing: 1px;
`;

export const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3.5rem); // Responsivo: cresce com a tela
  font-weight: 800;
  margin-bottom: 16px;
  line-height: 1.1;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
`;

export const MetaData = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 32px;
`;

export const Button = styled.button`
  background: white;
  color: #333;
  border: none;
  padding: 12px 32px;
  font-size: 1.1rem;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 10px;

  &:hover {
    background: rgba(255,255,255,0.9);
    transform: scale(1.05);
  }

  /* Ícone de "play" fake */
  &::before {
    content: '►';
    font-size: 0.9rem;
  }
`;