# NFTrade Backend

API REST para interagir com smart contracts de NFT desenvolvida com Node.js e Express.

## 📋 Sobre o Projeto

Backend desenvolvido em Node.js que fornece endpoints para interagir com smart contracts de NFT na blockchain Ethereum, incluindo funcionalidades de registro, login e gerenciamento de carteiras.

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express** - Framework web para Node.js
- **MongoDB** - Banco de dados NoSQL
- **Ethers.js** - Biblioteca para interagir com Ethereum
- **Truffle** - Framework para desenvolvimento de smart contracts
- **Solidity** - Linguagem para smart contracts
- **Swagger** - Documentação de API
- **JWT** - Autenticação baseada em tokens

## 📁 Estrutura do Projeto

```
├── api/                    # API REST
│   ├── routes/            # Rotas da API
│   ├── services/          # Serviços de negócio
│   └── ...
└── smart-contracts/        # Smart contracts Solidity
    ├── contracts/         # Contratos Solidity
    ├── migrations/        # Migrations do Truffle
    └── ...
```

## 🚀 Como Configurar

### Pré-requisitos

- Node.js >= 14.x
- MongoDB
- Truffle
- Ganache (para desenvolvimento local)

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/SEU-USUARIO/nftrade-backend.git
cd nftrade-backend
```

2. Instale as dependências da API:
```bash
cd api
yarn install
# ou
npm install
```

3. Instale as dependências dos smart contracts:
```bash
cd ../smart-contracts
yarn install
# ou
npm install
```

4. Configure as variáveis de ambiente:
```bash
cd ../api
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
- MongoDB connection string
- JWT secret
- Ethereum network RPC URL
- Contract addresses

## 🏃 Como Executar

### API
```bash
cd api
yarn start
# ou
npm start
```

### Smart Contracts

Para compilar os contratos:
```bash
cd smart-contracts
truffle compile
```

Para fazer deploy:
```bash
truffle migrate
```

## 📝 Scripts Disponíveis

- `yarn start` - Inicia o servidor da API
- `truffle compile` - Compila os smart contracts
- `truffle migrate` - Faz deploy dos contratos

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📌 Status do Projeto

Este projeto está arquivado e é mantido apenas para fins de portfólio. Não há suporte ativo ou atualizações planejadas.

