import 'dotenv/config';
import express from "express";
import conectDB from "./database/db.js";

// Importar as rotas
import userRouter from './modules/User/user.routes.js';
import collectionRouter from './modules/Collection/collection.routes.js';
import objectRouter from './modules/Object/object.routes.js';
import personRouter from './modules/Person/person.routes.js';
import loanRouter from './modules/Loan/loan.routes.js';

// Importar as associações (CRÍTICO PARA A MODULARIZAÇÃO FUNCIONAR)
import { setupAssociations } from './modules/associations.js';

const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());

// Registar as rotas
app.use('/user', userRouter);
app.use('/collection', collectionRouter);
app.use('/object', objectRouter);
app.use('/person', personRouter);
app.use('/loan', loanRouter);

// Função assíncrona de conexão
conectDB()
    .then(async (sequelize) => { // O conectDB retorna a instância do sequelize
        
        // 1. Configurar as Associações antes de tudo
        setupAssociations();

        // 2. Sincronizar o banco (Opcional, mas recomendado centralizar aqui em vez de nos models)
        // Isso garante que as tabelas de junção (como Emprestimos) sejam criadas com as chaves certas
        await sequelize.sync({ alter: true }); 

        // 3. Iniciar o servidor
        app.listen(PORT, (erro) => {
            if (!erro) {
                console.log(`Servidor online. http://localhost:${PORT}/`)
            } else {
                console.log(`Não foi possível executar: ${erro}`)
            }
        })
    })
    .catch((erro) => {
        console.log(`Erro de conexão com o database: ${erro}`);
    })