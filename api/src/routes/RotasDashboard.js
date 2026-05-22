import {Router} from "express";
import {BD} from "../../db.js";
import jwt from "jsonwebtoken";
import {autenticarToken} from '../middlewares/autenticacao.js';

const router = Router();
const SECRET_KEY = "sua_chave_secreta";

//endpoints 

//transacoes por categoria
router.get ('/dashboard', async (req,res) => {
    try{
        //grafico de pizza  de gastos por categoria
        const selecaoCategorias =`
             SELECT c.nome, SUM(t.valor) as TOTAL 
             FROM transacoes t 
             INNER JOIN categorias c ON t.id_categoria = c.id_categoria 
             WHERE t.tipo = 'S'
             GROUP BY c.nome
             ORDER BY total DESC
             `
             // 5 maiores gastos 
             const selecaoMaioresGastos =`
             SELECT descricao, valor, TO_CHAR(data_registro, 'DD/MM/YYYY') 
             FROM transacoes 
             WHERE tipo = 'S'
             ORDER BY valor DESC
             LIMIT 5
             `
             //card resumo do mes 
             const selecaoResumoMes =`
             SELECT 
                 SUM(CASE WHEN tipo = 'E' THEN valor ELSE 0 END) AS entradas,
                 SUM(CASE WHEN tipo = 'S' THEN valor ELSE 0 END) AS saidas,
                 SUM(CASE WHEN tipo = 'E' THEN valor ELSE -valor END) AS saldo
             FROM transacoes
             WHERE DATE_TRUNC('month', data_registro) = DATE_TRUNC('month', CURRENT_DATE)
             `

             // evolução mensal 
             const selecaoevolucaoMensal =`
             SELECT
                TO_CHAR(data_registro, 'MM/YYYY') AS mes,
             SUM(CASE WHEN tipo = 'E' THEN valor ELSE 0 END) AS entradas,
             SUM(CASE WHEN tipo = 'S' THEN valor ELSE 0 END) AS saidas
             FROM transacoes
             GROUP BY TO_CHAR(data_registro, 'MM/YYYY'), DATE_TRUNC('month', data_registro)
             ORDER BY DATE_TRUNC('month', data_registro) ASC
             `
             // consulta com as ultimas 5 transações
             const selecaoUltimasTransacoes =`
             SELECT descricao, valor, TO_CHAR(data_registro, 'DD/MM/YYYY') as data
             FROM transacoes
             ORDER BY data DESC
             LIMIT 5
             `
             const resCategorias = await BD.query (selecaoCategorias)
             const resMaioresGastos = await BD.query (selecaoMaioresGastos)
             const resResumoMes = await BD.query (selecaoResumoMes)
             const resEvolucaoMensal = await BD.query (selecaoevolucaoMensal)
             const resUltimasTransacoes = await BD.query (selecaoUltimasTransacoes)
             //objeto com todos os dados 
             const dadosDashboard ={
                resumoCategorias: resCategorias.rows,
                resumoMaioresGastos: resMaioresGastos.rows,
                resumoMes: resResumoMes.rows[0] || {entradas: 0, saidas: 0, saldo: 0},
                resumoEvolucaoMensal: resEvolucaoMensal.rows,
                resumoUltimasTransacoes: resUltimasTransacoes.rows
             }
             return res.status(200).json(dadosDashboard)
        }catch(error){
              return res.status(500).json
        }

})
router.get ('/dashboard/maiores-gastos', async (req,res) => {
    try{
        
             const resultado = await BD.query (comando)
             return res.status(200).json(resultado.rows)
        }catch(error){
              return res.status(500).json
        }

})

export default router;