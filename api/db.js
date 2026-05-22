import { Pool } from 'pg';

// const BD = new Pool ({
//     connectionString: 'postgres://postgres.zwjhwtgsliphtjqyroto:IdUzAxU7q3g1zIBi@aws-1-sa-east-1.pooler.supabase.com:5432/postgres',
//     ssl: {rejectUnauthorized: false}
// })
const BD = new Pool ({
    user: 'postgres',
    host: 'localhost',
    database: 'bd_finan_control_3b', 
   port: 5432, 
password: 'admin'
})

const testarConexao = async () => {
    try{
         const cliente = await BD.connect();
         console.log('conexão realizada com sucesso!');
         cliente.release(); //libera conexao
    }
    catch(error){
        console.error(`Erro ao conectar ao banco`, error.message)
    }
}

export {BD,testarConexao}