// CAAR Entregas · MODO DEMONSTRAÇÃO
// Roda o mesmo código do servidor (Codigo.gs) dentro do navegador, com dados de teste.
// Só é usado enquanto config.js estiver sem o endereço do servidor.
(function () {
var CHAVE = 'caar_demo_v2';
function hojeOff(d) { var x = new Date(Date.now() + d * 864e5 - 3 * 36e5); return x.toISOString().slice(0, 10); }
var BASE = {"Unidades": [["ID", "INEP", "Escola", "Condicao", "Escola_Sede", "Regiao", "Endereco", "Bairro", "Contato", "Login", "Senha", "Origem_Senha", "Ativo"], ["U001", "23061944", "ADRIANO MARTINS EEIEF", "Escola", "", "PRAIA", "CE 090, Km 05, S/N", "Pacheco", "3318-9026", "23061944", "1234", "Demonstração", "SIM"], ["U008", "23062100", "AUGUSTO CESAR SILVA SALES EEIEF", "Escola", "", "SEDE", "Rua 15 de Novembro, N.º 496", "Itambe", "3342-5206", "23062100", "1234", "Demonstração", "SIM"], ["U009", "23062118", "PROFISSIONAL BATISTA EEIEF", "Escola", "", "SEDE", "Rua 02, Nº. 105", "Pq. Soledade", "3342-1407", "23062118", "1234", "Demonstração", "SIM"], ["U011", "23062207", "CORALIA GONZAGA SALES EEIEF", "Escola", "", "SEDE", "Rua Vereador Gilberto Gadelha, S/N", "Pq. Soledade", "3342-2652", "23062207", "1234", "Demonstração", "SIM"], ["U003", "23061960", "ALBA PESSOA DA SILVA EEIEF", "Escola", "", "PRAIA", "Rua São Miguel, Nº 105", "Guagiru", "3318-9829", "23061960", "1234", "Demonstração", "SIM"], ["U010", "23062169", "CELINA SA MORAIS EEIEF", "Escola", "", "PRAIA", "Rua Otaviano Costa, SN", "Icarai", "3318-3128", "23062169", "1234", "Demonstração", "SIM"], ["U002", "23061952", "AFFONSO DE MEDEIROS EEIEF", "Escola", "", "PARQUE TABAPUA", "Rua 05, S/N", "Tabapua", "3285-6066", "23061952", "1234", "Demonstração", "SIM"], ["U007", "23062061", "DOM ANTONIO DE ALMEIDA LUSTOSA EEIEF", "Escola", "", "PARQUE TABAPUA", "Rua Pery, Nº 951", "Parque Albano", "3481-5993", "23062061", "1234", "Demonstração", "SIM"], ["U005", "23062029", "MONSENHOR ANDRE VIANA CAMURCA EEIEF", "Escola", "", "METROPOLE", "Rua NW 05, Nº 40", "Conjunto Araturi", "3475-1450", "23062029", "1234", "Demonstração", "SIM"], ["U015", "23062290", "EDGARD VIEIRA GUERRA EEIEF", "Escola", "", "METROPOLE", "Av. Contorno Sul, 255", "Nova Metropole", "3213-3711", "23062290", "1234", "Demonstração", "SIM"], ["U129", "23063025", "BRASILEIRINHO", "Anexo", "MANUEL CAMILO EEIEF", "PARQUE TABAPUA", "Rua Polonia ,Nº 1084", "Parque das Nações", "", "23063025A1", "1234", "Demonstração", "SIM"]], "Usuarios": [["Login", "Senha", "Nome", "Perfil", "Telefone", "Ativo"], ["caar", "1234", "Equipe CAAR", "CAAR", "", "SIM"], ["debora", "1234", "Débora", "CAAR", "", "SIM"], ["mot01", "1234", "Motorista 01", "MOTORISTA", "(85) 98877-6655", "SIM"], ["mot02", "1234", "Motorista 02", "MOTORISTA", "", "SIM"]], "Avaliacoes": [["ID", "Nome", "Ativa"], ["AV01", "Avalie.CE", "SIM"], ["AV02", "Avalia B3", "SIM"], ["AV03", "SPAECE", "SIM"], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]], "Rotas": [["Rota_ID", "Data", "Avaliacao", "Motorista_Login", "Motorista_Nome", "Descricao", "Status", "Criado_por", "Criado_em"]], "Paradas": [["Parada_ID", "Rota_ID", "Ordem", "Unidade_ID", "INEP", "Escola", "Regiao", "Material", "Volumes", "Status", "Envio_ID", "Entregue_em", "Recebido_por", "Funcao", "Telefone", "Volumes_Entregues", "Anotacao_Motorista", "Latitude", "Longitude", "Precisao_m", "Assinatura_ID", "Foto_ID", "Sincronizado_em", "Confirmacao", "Confirmado_por", "Confirmado_funcao", "Confirmado_em", "Anotacao_Escola"]], "Avisos": [["Aviso_ID", "Data", "Autor", "Unidade_ID", "Escola", "Parada_ID", "Mensagem", "Lido_em", "Resposta", "Respondido_por", "Respondido_em"]], "Log": [["Data_Hora", "Usuario", "Acao", "Detalhe"]], "Config": [["Chave", "Valor", "Descricao"], ["ORGAO", "Prefeitura Municipal de Caucaia", "Linha 1 do cabeçalho do comprovante"], ["SECRETARIA", "Secretaria Municipal de Educação", "Linha 2 do cabeçalho"], ["CELULA", "Célula de Avaliação da Aprendizagem e Resultados (CAAR)", "Linha 3 do cabeçalho"], ["TITULO", "COMPROVANTE DE ENTREGA DE MATERIAL DE AVALIAÇÃO", "Título do comprovante"], ["PASTA_DRIVE_ID", "DEMO", "Preenchido automaticamente na instalação (fotos e assinaturas)"], ["EXIGIR_FOTO", "NAO", "SIM = motorista só conclui a entrega com foto"], ["EXIGIR_ASSINATURA", "SIM", "SIM = motorista só conclui a entrega com assinatura"], ["VERSAO", "1.0", "Versão do sistema"], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]]};
var st;
try { st = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
if (!st) {
  st = { sheets: BASE, files: {}, props: { SEGREDO: 'demo-' + Math.random() }, cache: {} };
  var h = hojeOff(0), o = hojeOff(-1), U = BASE.Unidades.slice(1);
  var R = BASE.Rotas, P = BASE.Paradas, cab = P[0];
  R.push(['R00001', o, 'Avalie.CE', 'mot01', 'Motorista 01', 'Rota Sede (teste)', 'ATIVA', 'Equipe CAAR', o + 'T07:00:00']);
  R.push(['R00002', h, 'Avalia B3', 'mot01', 'Motorista 01', 'Rota Praia e Tabapuá (teste)', 'ATIVA', 'Equipe CAAR', h + 'T07:00:00']);
  function par(id, rota, ord, u, mat, vol, extra) {
    var row = cab.map(function () { return ''; });
    var v = { Parada_ID: id, Rota_ID: rota, Ordem: ord, Unidade_ID: u[0], INEP: u[1], Escola: u[2], Regiao: u[5], Material: mat, Volumes: vol, Status: 'PENDENTE' };
    for (var k in extra) v[k] = extra[k];
    cab.forEach(function (c, i) { if (v[c] !== undefined) row[i] = String(v[c]); });
    P.push(row);
  }
  par('P00001', 'R00001', 1, U[1], 'Caixa de provas', '2', { Status: 'CONFIRMADA', Envio_ID: 'demo1', Entregue_em: o + 'T08:40:12', Recebido_por: 'Francisca Lima', Funcao: 'Diretor(a)', Telefone: '(85) 98888-0000', Volumes_Entregues: '2', Confirmacao: 'OK', Confirmado_por: 'Francisca Lima', Confirmado_funcao: 'Diretor(a)', Confirmado_em: o + 'T09:02:00', Sincronizado_em: o + 'T08:41:00' });
  par('P00002', 'R00001', 2, U[2], 'Caixa de provas', '3', { Status: 'DIVERGENCIA', Envio_ID: 'demo2', Entregue_em: o + 'T09:15:40', Recebido_por: 'Antônio Sousa', Funcao: 'Porteiro(a)', Volumes_Entregues: '3', Anotacao_Motorista: 'Direção ausente; recebido na portaria.', Confirmacao: 'DIVERGENCIA', Confirmado_por: 'Coordenação', Confirmado_funcao: 'Coordenador(a)', Confirmado_em: o + 'T10:30:00', Anotacao_Escola: 'Chegaram 2 caixas, não 3.', Sincronizado_em: o + 'T11:10:00' });
  par('P00003', 'R00001', 3, U[3], 'Caixa de provas', '1', { Status: 'NAO_ENTREGUE', Envio_ID: 'demo3', Entregue_em: o + 'T10:05:00', Anotacao_Motorista: 'Escola fechada: sem expediente por falta de energia.', Sincronizado_em: o + 'T10:06:00' });
  par('P00004', 'R00002', 1, U[0], 'Caixa de provas + malote', '2', {});
  par('P00005', 'R00002', 2, U[U.length - 1], 'Malote', '1', {});
  par('P00006', 'R00002', 3, U[4], 'Caixa de provas', '2', {});
  par('P00007', 'R00002', 4, U[5], 'Caixa de provas', '1', {});
}
function salvar() { try { localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) { try { st.files = {}; localStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e2) {} } }
var enc = new TextEncoder(), dec = new TextDecoder();
function b64(bytes) { var s = ''; for (var i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.slice(i, i + 8192)); return btoa(s); }
function unb64(s) { var b = atob(s), a = new Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function sha256(m) {
  var K = [], H = [], p = 2, n = 0;
  function frac(x) { return (x - Math.floor(x)) * 4294967296 | 0; }
  while (n < 64) { var ok = true; for (var d = 2; d * d <= p; d++) if (p % d === 0) { ok = false; break; } if (ok) { if (n < 8) H[n] = frac(Math.sqrt(p)); K[n++] = frac(Math.cbrt(p)); } p++; }
  var l = m.length, b = m.slice(); b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  var bits = l * 8; for (var i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (bits >>> (i * 8)) & 255);
  var w = new Array(64);
  for (var o = 0; o < b.length; o += 64) {
    for (i = 0; i < 16; i++) w[i] = b[o + 4 * i] << 24 | b[o + 4 * i + 1] << 16 | b[o + 4 * i + 2] << 8 | b[o + 4 * i + 3];
    for (i = 16; i < 64; i++) { var x = w[i - 15], y = w[i - 2];
      var s0 = (x >>> 7 | x << 25) ^ (x >>> 18 | x << 14) ^ x >>> 3, s1 = (y >>> 17 | y << 15) ^ (y >>> 19 | y << 13) ^ y >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 | 0; }
    var a = H.slice();
    for (i = 0; i < 64; i++) {
      var e = a[4], S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7), ch = e & a[5] ^ ~e & a[6];
      var t1 = a[7] + S1 + ch + K[i] + w[i] | 0, A = a[0], S0 = (A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10), mj = A & a[1] ^ A & a[2] ^ a[1] & a[2];
      a = [t1 + S0 + mj | 0, A, a[1], a[2], a[3] + t1 | 0, a[4], a[5], a[6]];
    }
    for (i = 0; i < 8; i++) H[i] = H[i] + a[i] | 0;
  }
  var out = []; H.forEach(function (h) { out.push(h >>> 24 & 255, h >>> 16 & 255, h >>> 8 & 255, h & 255); }); return out;
}
function hmac(msg, key) {
  var k = Array.from(enc.encode(key)); if (k.length > 64) k = sha256(k); while (k.length < 64) k.push(0);
  var ip = k.map(function (x) { return x ^ 0x36; }), op = k.map(function (x) { return x ^ 0x5c; });
  return sha256(op.concat(sha256(ip.concat(Array.from(enc.encode(msg))))));
}
function Sheet(name) { var v = st.sheets[name]; var me = {
  getDataRange: function () { return { getValues: function () { var w = v[0].length; return v.map(function (r) { var x = r.slice(); while (x.length < w) x.push(''); return x; }); } }; },
  getName: function () { return name; },
  getLastRow: function () { return v.length; },
  getRange: function (r, c, nr, nc) { var o = { setNumberFormat: function () { return o; },
    setValue: function (x) { while (v.length < r) v.push(v[0].map(function () { return ''; })); v[r - 1][c - 1] = x; return o; },
    setValues: function (m) { m.forEach(function (row, i) { while (v.length < r + i) v.push(v[0].map(function () { return ''; })); row.forEach(function (x, j) { v[r - 1 + i][c - 1 + j] = x; }); }); return o; } }; return o; },
  appendRow: function (row) { v.push(row); } }; return me; }
var SpreadsheetApp = { getActiveSpreadsheet: function () { return { getSheetByName: function (n) { return st.sheets[n] ? Sheet(n) : null; } }; } };
var PropertiesService = { getScriptProperties: function () { return { getProperty: function (k) { return st.props[k] || null; }, setProperty: function (k, x) { st.props[k] = x; } }; } };
var CacheService = { getScriptCache: function () { return { get: function (k) { return st.cache[k] || null; }, put: function (k, x) { st.cache[k] = x; }, remove: function (k) { delete st.cache[k]; } }; } };
var LockService = { getScriptLock: function () { return { waitLock: function () {}, releaseLock: function () {} }; } };
var Utilities = { Charset: { UTF_8: 'utf8' },
  getUuid: function () { return Math.random().toString(36).slice(2) + Date.now().toString(36); },
  base64EncodeWebSafe: function (x) { var bytes = typeof x === 'string' ? Array.from(enc.encode(x)) : x; return b64(bytes).replace(/\+/g, '-').replace(/\//g, '_'); },
  base64DecodeWebSafe: function (s) { return unb64(s.replace(/-/g, '+').replace(/_/g, '/')); },
  base64Decode: unb64, base64Encode: function (b) { return b64(b); },
  computeHmacSha256Signature: hmac,
  newBlob: function (b, ct, n) { return { getDataAsString: function () { return dec.decode(new Uint8Array(b)); }, getBytes: function () { return b; }, getContentType: function () { return ct; } }; },
  formatDate: function (d, tz, f) { return new Date(d.getTime() - 3 * 36e5).toISOString().slice(0, f.length > 12 ? 19 : 10); } };
var DriveApp = { createFolder: function () { return { getId: function () { return 'DEMO'; } }; },
  getFolderById: function () { return { createFile: function (b) { var id = 'F' + Date.now() + Math.random().toString(36).slice(2, 6); st.files[id] = { ct: b.getContentType(), d: b64(b.getBytes()) }; return { getId: function () { return id; } }; } }; },
  getFileById: function (id) { var f = st.files[id]; if (!f) throw new Error('Arquivo indisponível na demonstração.'); return { getBlob: function () { return Utilities.newBlob(unb64(f.d), f.ct); } }; } };
var MailApp = { getRemainingDailyQuota: function () { return 100; }, sendEmail: function (o) { (st.emails = st.emails || []).push({ to: o.to, subject: o.subject, quando: new Date().toISOString() }); } };
var Logger = { log: function () {} };
var ContentService = { MimeType: { JSON: 1 }, createTextOutput: function (t) { return { setMimeType: function () { return t; } }; } };
// ======================= código do servidor (idêntico ao Codigo.gs) =======================
/**
 * CAAR Entregas · Servidor (Google Apps Script) · versão 2.0
 * Secretaria Municipal de Educação de Caucaia · CAAR
 *
 * Este código fica DENTRO da planilha "Banco_Entregas_CAAR" (Extensões > Apps Script).
 * As senhas nunca saem da planilha: o app envia login e senha, o servidor confere
 * e devolve apenas um "crachá" (token) assinado.
 *
 * Instalação ou atualização: execute configurarSistema() (pode repetir sem risco) e depois
 * Implantar > Gerenciar implantações > editar > Nova versão.
 * Para trazer endereço, região, contato e e-mail das escolas: execute importarDadosEscolas().
 */

var VERSAO_API = '2.0';
var DIAS_TOKEN = { CAAR: 7, GERENTE: 7, ESCOLA: 7, MOTORISTA: 30 };
var EQUIPE = ['CAAR', 'GERENTE'];
var PERFIS_USUARIO = ['CAAR', 'GERENTE', 'MOTORISTA'];
var MAX_TENTATIVAS = 6;        // erros de senha seguidos antes do bloqueio
var BLOQUEIO_SEG = 15 * 60;    // 15 minutos

// planilha de onde vêm os dados cadastrais das escolas (importarDadosEscolas)
var FONTE_ESCOLAS_ID = '1IsHEm844t2Ze5hJAyD_voOM1ss8gOmuVg00iefcUo7I';
var FONTE_ESCOLAS_GID = 740533680;

// ------------------------------------------------------------------ instalação e atualização
function configurarSistema() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SEGREDO')) {
    props.setProperty('SEGREDO', Utilities.getUuid() + Utilities.getUuid());
  }
  ['Rotas', 'Paradas', 'Avisos', 'Log', 'Unidades', 'Usuarios', 'Avaliacoes', 'Config'].forEach(function (n) {
    if (!ss.getSheetByName(n)) throw new Error('A aba "' + n + '" não existe. Importe a planilha-base completa.');
  });
  atualizarEstrutura_();
  var cfg = lerConfig_();
  var pastaId = cfg.PASTA_DRIVE_ID;
  var ok = false;
  if (pastaId) { try { DriveApp.getFolderById(pastaId); ok = true; } catch (e) {} }
  if (!ok) {
    var pasta = DriveApp.createFolder('CAAR Entregas · Fotos e assinaturas');
    gravarConfig_('PASTA_DRIVE_ID', pasta.getId());
  }
  try { MailApp.getRemainingDailyQuota(); } catch (e) {} // pede a autorização de e-mail já na instalação
  registrarLog_('sistema', 'INSTALACAO', 'configurarSistema executado (v' + VERSAO_API + ')');
  return 'Sistema configurado (versão ' + VERSAO_API + '). Agora atualize a implantação do App da Web.';
}

// acrescenta colunas e configurações novas sem apagar nada (pode rodar várias vezes)
function atualizarEstrutura_() {
  garantirColunas_('Rotas', ['Versao', 'Tipo', 'Saida_em', 'Email_enviado']);
  garantirColunas_('Paradas', ['Modo', 'Registrado_por']);
  garantirColunas_('Unidades', ['Email']);
  garantirColunas_('Avaliacoes', ['Versoes']);
  var cfg = lerConfig_();
  var novos = [
    ['VERSOES', '1º bimestre;2º bimestre;3º bimestre;4º bimestre', 'Versões da prova oferecidas ao criar rota (separadas por ;). A aba Avaliacoes › Versoes vale mais, se preenchida'],
    ['ENVIAR_EMAIL', 'SIM', 'SIM = avisa a escola por e-mail quando o motorista inicia a rota'],
    ['APP_URL', 'https://spaece-coder.github.io/caar-entregas/', 'Endereço do aplicativo, citado nos e-mails'],
    ['EMAIL_RESPOSTA', '', 'E-mail que recebe as respostas das escolas (opcional)']
  ];
  novos.forEach(function (n) {
    if (cfg[n[0]] === undefined) {
      var t = tabela_('Config');
      t.inserir([{ Chave: n[0], Valor: n[1], Descricao: n[2] }]);
    }
  });
  gravarConfig_('VERSAO', VERSAO_API);
  // primeira gerente: Débora (só se ainda não houver nenhuma)
  var tu = tabela_('Usuarios');
  var temGerente = tu.linhas.some(function (r) { return String(r.Perfil).toUpperCase() === 'GERENTE'; });
  if (!temGerente) {
    var deb = tu.linhas.filter(function (r) { return igual_(r.Login, 'debora'); })[0];
    if (deb) tu.atualizar(deb, { Perfil: 'GERENTE' });
  }
  // Tipo das rotas antigas
  var tr = tabela_('Rotas');
  tr.linhas.forEach(function (r) { if (!r.Tipo) tr.atualizar(r, { Tipo: 'ENTREGA' }); });
}

function garantirColunas_(aba, colunas) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(aba);
  var cab = sh.getDataRange().getValues()[0].map(function (h) { return String(h).trim(); });
  while (cab.length && cab[cab.length - 1] === '') cab.pop();
  colunas.forEach(function (c) {
    if (cab.indexOf(c) < 0) {
      cab.push(c);
      sh.getRange(1, cab.length).setValue(c);
    }
  });
}

// ------------------------------------------------------------------ importação dos dados das escolas
/**
 * Lê a planilha de cadastro das escolas (FONTE_ESCOLAS_ID) e atualiza, na aba Unidades,
 * Escola, Condicao, Regiao, Endereco, Bairro, Contato e Email.
 * Liga as linhas pelo INEP (e pelo nome, quando o INEP se repete ou falta).
 * Login, Senha e Ativo nunca são alterados. Antes de gravar, faz uma cópia da aba Unidades.
 */
function importarDadosEscolas() {
  var fonte = SpreadsheetApp.openById(FONTE_ESCOLAS_ID);
  var sh = fonte.getSheetByName('Unidades') || fonte.getSheets().filter(function (s) { return s.getSheetId() === FONTE_ESCOLAS_GID; })[0];
  if (!sh) throw new Error('Não encontrei a aba Unidades na planilha de origem.');
  var v = sh.getDataRange().getValues();
  // acha a linha de cabeçalho (a primeira, nas 10 de cima, que tenha INEP)
  var hi = -1;
  for (var i = 0; i < Math.min(10, v.length); i++) {
    if (v[i].some(function (c) { return norm_(c) === 'INEP' || norm_(c).indexOf('INEP') === 0; })) { hi = i; break; }
  }
  if (hi < 0) throw new Error('Não encontrei a coluna INEP na aba "' + sh.getName() + '" da planilha de origem.');
  var cab = v[hi].map(norm_);
  function col(nomes) {
    for (var k = 0; k < nomes.length; k++) { var j = cab.indexOf(nomes[k]); if (j >= 0) return j; }
    for (k = 0; k < nomes.length; k++) { for (var j2 = 0; j2 < cab.length; j2++) if (cab[j2].indexOf(nomes[k]) === 0) return j2; }
    return -1;
  }
  var C = {
    INEP: col(['INEP', 'CODIGOINEP', 'CODINEP']),
    Escola: col(['ESCOLA', 'NOMEDAESCOLA', 'NOMEESCOLA', 'UNIDADE', 'NOME']),
    Condicao: col(['CONDICAO', 'SITUACAO', 'TIPO']),
    Regiao: col(['REGIAO', 'SUPERINTENDENCIA', 'DISTRITO']),
    Endereco: col(['ENDERECO', 'LOGRADOURO']),
    Bairro: col(['BAIRRO', 'LOCALIDADE']),
    Contato: col(['CONTATO', 'TELEFONE', 'FONE', 'CELULAR']),
    Email: col(['EMAIL', 'EMAILDAESCOLA', 'EMAILINSTITUCIONAL'])
  };
  var achadas = Object.keys(C).filter(function (k) { return C[k] >= 0; });
  var faltam = Object.keys(C).filter(function (k) { return C[k] < 0; });
  if (C.INEP < 0) throw new Error('Coluna INEP não encontrada.');

  var porInep = {}, todas = [];
  for (i = hi + 1; i < v.length; i++) {
    var r = v[i], inep = String(r[C.INEP]).replace(/\D/g, '');
    if (!inep && (C.Escola < 0 || !r[C.Escola])) continue;
    var o = {};
    achadas.forEach(function (k) { o[k] = String(r[C[k]] === null ? '' : r[C[k]]).trim(); });
    o.INEP = inep;
    todas.push(o);
    (porInep[inep] = porInep[inep] || []).push(o);
  }

  // cópia de segurança
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var nomeCopia = 'Unidades_copia_' + Utilities.formatDate(new Date(), 'America/Fortaleza', 'yyyyMMdd_HHmm');
  ss.getSheetByName('Unidades').copyTo(ss).setName(nomeCopia);

  var t = tabela_('Unidades');
  var atualizadas = 0, semPar = [];
  t.linhas.forEach(function (u) {
    var cand = porInep[String(u.INEP).replace(/\D/g, '')] || [];
    var s = null;
    if (cand.length === 1) s = cand[0];
    else {
      var nu = norm_(u.Escola);
      var lista = cand.length ? cand : todas;
      s = lista.filter(function (x) { return x.Escola && norm_(x.Escola) === nu; })[0] || null;
    }
    if (!s) { semPar.push(u.ID + ' ' + u.Escola); return; }
    var mud = {};
    ['Escola', 'Condicao', 'Regiao', 'Endereco', 'Bairro', 'Contato', 'Email'].forEach(function (k) {
      if (s[k] === undefined || s[k] === '') return;
      var val = s[k];
      if (k === 'Regiao') val = regiao_(val);
      if (k === 'Condicao') { if (/anexo/i.test(val)) val = 'Anexo'; else if (/escola|sede/i.test(val)) val = 'Escola'; else return; }
      if (k === 'Email') val = val.toLowerCase().replace(/\s+/g, '');
      if (String(u[k] || '') !== val) mud[k] = val;
    });
    if (Object.keys(mud).length) { t.atualizar(u, mud); atualizadas++; }
  });
  // padroniza também as regiões que não vieram da fonte (ex.: "BR 222" e "BR-222")
  tabela_('Unidades').linhas.forEach(function (u) { var rg = regiao_(u.Regiao); if (rg !== String(u.Regiao || '')) t.atualizar(u, { Regiao: rg }); });

  var msg = 'Importação concluída: ' + atualizadas + ' unidade(s) atualizada(s). Colunas usadas: ' + achadas.join(', ') +
    (faltam.length ? '. Colunas não encontradas na origem: ' + faltam.join(', ') : '') +
    '. Sem correspondência: ' + semPar.length + (semPar.length ? ' (' + semPar.slice(0, 30).join('; ') + ')' : '') +
    '. Cópia de segurança: aba ' + nomeCopia + '.';
  registrarLog_('sistema', 'IMPORTACAO', msg);
  Logger.log(msg);
  return msg;
}

function norm_(s) {
  return String(s === null || s === undefined ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}
function regiao_(s) {
  var x = String(s || '').trim().toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ');
  return x.replace(/^BR\s*-?\s*(\d+)$/, 'BR-$1');
}

// ------------------------------------------------------------------ entrada HTTP
function doGet() {
  return json_({ ok: true, servico: 'CAAR Entregas', versao: VERSAO_API });
}

function doPost(e) {
  var req;
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, erro: 'Requisição inválida.' });
  }
  try {
    var acao = req.acao;
    if (acao === 'login') return json_(login_(req));
    var u = verificarToken_(req.token, acao === 'registrar_entregas' || acao === 'iniciar_rota');
    var EQ = EQUIPE, TODOS = ['CAAR', 'GERENTE', 'ESCOLA', 'MOTORISTA'];
    var mapa = {
      dados_motorista: [['MOTORISTA'].concat(EQ), dadosMotorista_],
      registrar_entregas: [['MOTORISTA'].concat(EQ), registrarEntregas_],
      iniciar_rota: [['MOTORISTA'].concat(EQ), iniciarRota_],
      dados_escola: [['ESCOLA'], dadosEscola_],
      confirmar_recebimento: [['ESCOLA'], confirmarRecebimento_],
      responder_aviso: [['ESCOLA'], responderAviso_],
      painel: [EQ, painel_],
      criar_rota: [EQ, criarRota_],
      cancelar_rota: [EQ, cancelarRota_],
      enviar_aviso: [EQ, enviarAviso_],
      registrar_retirada: [EQ, registrarRetirada_],
      cadastros: [['GERENTE'], cadastros_],
      usuario_salvar: [['GERENTE'], usuarioSalvar_],
      unidade_salvar: [['GERENTE'], unidadeSalvar_],
      arquivo: [TODOS, arquivo_]
    };
    var h = mapa[acao];
    if (!h) return json_({ ok: false, erro: 'Ação desconhecida.' });
    if (h[0].indexOf(u.p) < 0) return json_({ ok: false, erro: 'Seu perfil não tem acesso a esta função.' });
    return json_(h[1](req, u));
  } catch (err) {
    var msg = String(err && err.message || err);
    if (msg.indexOf('SESSAO:') === 0) return json_({ ok: false, sessao: true, erro: msg.slice(7) });
    try { registrarLog_('erro', 'ERRO', (req && req.acao) + ': ' + msg); } catch (e2) {}
    return json_({ ok: false, erro: msg });
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// ------------------------------------------------------------------ login e token
function login_(req) {
  var login = String(req.login || '').trim();
  var senha = String(req.senha || '').trim();
  if (!login || !senha) return { ok: false, erro: 'Informe login e senha.' };
  var cache = CacheService.getScriptCache();
  var chave = 'tent_' + login.toLowerCase();
  var tent = Number(cache.get(chave) || 0);
  if (tent >= MAX_TENTATIVAS) return { ok: false, erro: 'Muitas tentativas. Aguarde 15 minutos.' };

  var achou = null;
  tabela_('Usuarios').linhas.some(function (r) {
    if (igual_(r.Login, login) && mesmaSenha_(r.Senha, senha) && simNao_(r.Ativo)) {
      achou = { l: String(r.Login), p: String(r.Perfil).toUpperCase(), n: String(r.Nome), u: '' };
      return true;
    }
  });
  if (!achou) {
    tabela_('Unidades').linhas.some(function (r) {
      if (igual_(r.Login, login) && mesmaSenha_(r.Senha, senha) && simNao_(r.Ativo)) {
        achou = { l: String(r.Login), p: 'ESCOLA', n: String(r.Escola), u: String(r.ID) };
        return true;
      }
    });
  }
  if (!achou || !DIAS_TOKEN[achou.p]) {
    cache.put(chave, String(tent + 1), BLOQUEIO_SEG);
    return { ok: false, erro: 'Login ou senha incorretos.' };
  }
  cache.remove(chave);
  achou.e = Date.now() + DIAS_TOKEN[achou.p] * 864e5;
  registrarLog_(achou.l, 'LOGIN', achou.p);
  return { ok: true, token: assinar_(achou), usuario: { login: achou.l, perfil: achou.p, nome: achou.n, unidade: achou.u }, config: configPublica_() };
}

function assinar_(obj) {
  var corpo = Utilities.base64EncodeWebSafe(JSON.stringify(obj), Utilities.Charset.UTF_8);
  return corpo + '.' + hmac_(corpo);
}

function hmac_(txt) {
  var seg = PropertiesService.getScriptProperties().getProperty('SEGREDO');
  if (!seg) throw new Error('Sistema não configurado: execute configurarSistema().');
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(txt, seg));
}

function verificarToken_(token, toleranteAoPrazo) {
  if (!token || String(token).indexOf('.') < 0) throw new Error('SESSAO:Faça login novamente.');
  var partes = String(token).split('.');
  if (hmac_(partes[0]) !== partes[1]) throw new Error('SESSAO:Sessão inválida. Faça login novamente.');
  var obj = JSON.parse(Utilities.newBlob(Utilities.base64DecodeWebSafe(partes[0])).getDataAsString('UTF-8'));
  // entregas feitas sem internet podem chegar depois do prazo do token: aceitamos até 60 dias
  var limite = obj.e + (toleranteAoPrazo ? 60 * 864e5 : 0);
  if (Date.now() > limite) throw new Error('SESSAO:Sua sessão expirou. Faça login novamente.');
  // usuário desativado ou com perfil trocado perde o acesso na hora (equipe e motoristas)
  if (obj.p !== 'ESCOLA') {
    var r = tabela_('Usuarios').linhas.filter(function (x) { return igual_(x.Login, obj.l); })[0];
    if (!r || !simNao_(r.Ativo) || String(r.Perfil).toUpperCase() !== obj.p) throw new Error('SESSAO:Seu acesso foi alterado. Faça login novamente.');
  }
  return obj;
}

// ------------------------------------------------------------------ motorista
function dadosMotorista_(req, u) {
  var rotas = tabela_('Rotas').linhas.filter(function (r) {
    return String(r.Status) !== 'CANCELADA' && String(r.Tipo) !== 'RETIRADA' && (EQUIPE.indexOf(u.p) >= 0 || igual_(r.Motorista_Login, u.l));
  });
  var ids = {};
  rotas.forEach(function (r) { ids[r.Rota_ID] = 1; });
  var paradas = tabela_('Paradas').linhas.filter(function (p) { return ids[p.Rota_ID]; });
  return { ok: true, rotas: rotas.map(limpa_), paradas: paradas.map(limpa_), unidades: unidadesPublicas_(), agora: agoraTxt_() };
}

function registrarEntregas_(req, u) {
  var itens = req.itens || [];
  var resultados = [];
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var t = tabela_('Paradas');
    var cfg = lerConfig_();
    itens.forEach(function (it) {
      try {
        var p = t.linhas.filter(function (x) { return String(x.Parada_ID) === String(it.parada_id); })[0];
        if (!p) throw new Error('Parada não encontrada.');
        var rota = tabela_('Rotas').linhas.filter(function (r) { return String(r.Rota_ID) === String(p.Rota_ID); })[0];
        if (u.p === 'MOTORISTA') {
          if (!rota || !igual_(rota.Motorista_Login, u.l)) throw new Error('Esta parada não pertence à sua rota.');
        }
        if (rota && String(rota.Status) === 'CANCELADA') throw new Error('Esta rota foi cancelada pela CAAR.');
        if (p.Envio_ID && String(p.Envio_ID) === String(it.envio_id)) {
          resultados.push({ envio_id: it.envio_id, ok: true, repetido: true });
          return;
        }
        if (p.Envio_ID && (String(p.Status) === 'ENTREGUE' || String(p.Status) === 'CONFIRMADA' || String(p.Status) === 'DIVERGENCIA')) {
          throw new Error('Esta parada já tinha uma entrega registrada (' + p.Entregue_em + (p.Modo === 'RETIRADA' ? ', retirada no setor CAAR' : '') + ').');
        }
        var sit = it.situacao === 'NAO_ENTREGUE' ? 'NAO_ENTREGUE' : 'ENTREGUE';
        var modo = (it.modo === 'RETIRADA' && EQUIPE.indexOf(u.p) >= 0) ? 'RETIRADA' : 'ENTREGA';
        var stFinal = sit;
        // se a escola já confirmou antes de o celular do motorista sincronizar, mantém a confirmação
        if (sit === 'ENTREGUE' && p.Confirmacao) stFinal = String(p.Confirmacao) === 'OK' ? 'CONFIRMADA' : 'DIVERGENCIA';
        if (sit === 'ENTREGUE') {
          if (!it.recebido_por) throw new Error('Falta o nome de quem recebeu.');
          if (simNao_(cfg.EXIGIR_ASSINATURA) && !it.assinatura) throw new Error('Falta a assinatura.');
          if (simNao_(cfg.EXIGIR_FOTO) && !it.foto && modo !== 'RETIRADA') throw new Error('Falta a foto.');
        }
        var pasta = DriveApp.getFolderById(cfg.PASTA_DRIVE_ID);
        var base = p.Parada_ID + '_' + String(p.Escola).slice(0, 40).replace(/[^\w ]+/g, '');
        var assId = it.assinatura ? salvarImagem_(pasta, it.assinatura, base + '_assinatura') : '';
        var fotoId = it.foto ? salvarImagem_(pasta, it.foto, base + '_foto') : '';
        t.atualizar(p, {
          Status: stFinal, Envio_ID: it.envio_id, Entregue_em: it.momento || agoraTxt_(),
          Recebido_por: it.recebido_por || '', Funcao: it.funcao || '', Telefone: it.telefone || '',
          Volumes_Entregues: it.volumes || '', Anotacao_Motorista: it.anotacao || '',
          Latitude: it.lat || '', Longitude: it.lng || '', Precisao_m: (it.prec === undefined || it.prec === null) ? '' : it.prec,
          Assinatura_ID: assId, Foto_ID: fotoId, Sincronizado_em: agoraTxt_(),
          Modo: modo, Registrado_por: u.n
        });
        registrarLog_(u.l, modo === 'RETIRADA' ? 'RETIRADA' : sit, p.Parada_ID + ' · ' + p.Escola);
        resultados.push({ envio_id: it.envio_id, ok: true });
      } catch (e) {
        resultados.push({ envio_id: it.envio_id, ok: false, erro: String(e.message || e) });
      }
    });
  } finally {
    lock.releaseLock();
  }
  return { ok: true, resultados: resultados };
}

function salvarImagem_(pasta, dataUrl, nome) {
  var m = String(dataUrl).match(/^data:(image\/[a-z]+);base64,(.+)$/);
  if (!m) return '';
  var ext = m[1] === 'image/png' ? '.png' : '.jpg';
  var blob = Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], nome + ext);
  return pasta.createFile(blob).getId();
}

// o motorista avisa que saiu; as escolas da rota que ainda aguardam recebem e-mail
function iniciarRota_(req, u) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var t, r, saida;
  try {
    t = tabela_('Rotas');
    r = t.linhas.filter(function (x) { return String(x.Rota_ID) === String(req.rota_id); })[0];
    if (!r) throw new Error('Rota não encontrada.');
    if (u.p === 'MOTORISTA' && !igual_(r.Motorista_Login, u.l)) throw new Error('Esta rota não é sua.');
    if (String(r.Status) === 'CANCELADA') throw new Error('Esta rota foi cancelada pela CAAR.');
    if (r.Saida_em) return { ok: true, ja: true, saida_em: String(r.Saida_em), emails: 0 };
    saida = req.momento || agoraTxt_();
    t.atualizar(r, { Saida_em: saida });
  } finally { lock.releaseLock(); }
  // os e-mails saem fora do bloqueio, para não travar os outros usuários
  var env = 0, info = 'e-mail desligado (Config › ENVIAR_EMAIL)';
  var cfg = lerConfig_();
  if (simNao_(cfg.ENVIAR_EMAIL)) {
    try { env = enviarEmailsSaida_(r, saida, cfg); info = env + ' e-mail(s) em ' + agoraTxt_(); }
    catch (e) { info = 'falha no e-mail: ' + String(e.message || e); }
    t.atualizar(r, { Email_enviado: info });
  }
  registrarLog_(u.l, 'SAIDA_ROTA', r.Rota_ID + ' · ' + info);
  return { ok: true, saida_em: saida, emails: env };
}

function enviarEmailsSaida_(r, saida, cfg) {
  var un = {};
  unidadesPublicas_().forEach(function (x) { un[x.ID] = x; });
  var ps = tabela_('Paradas').linhas.filter(function (p) { return String(p.Rota_ID) === String(r.Rota_ID); })
    .sort(function (a, b) { return Number(a.Ordem) - Number(b.Ordem); });
  var mot = tabela_('Usuarios').linhas.filter(function (x) { return igual_(x.Login, r.Motorista_Login); })[0] || {};
  var telMot = String(mot.Telefone || '').replace(/\D/g, '').length >= 8 ? String(mot.Telefone) : '';
  var hora = String(saida).slice(11, 16), data = String(saida).slice(0, 10).split('-').reverse().join('/');
  var aval = String(r.Avaliacao) + (r.Versao ? ' · ' + r.Versao : '');
  var n = 0;
  ps.forEach(function (p) {
    if (String(p.Status) !== 'PENDENTE') return;
    var x = un[p.Unidade_ID] || {};
    var para = String(x.Email || '').split(/[;,\s]+/).filter(function (e) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e); });
    if (!para.length) return;
    if (MailApp.getRemainingDailyQuota() < 1) throw new Error('cota diária de e-mails do Google esgotada');
    var corpo = '<div style="font:15px/1.5 Arial,sans-serif;color:#13212e">' +
      '<p>Prezada equipe da <b>' + escH_(p.Escola) + '</b>,</p>' +
      '<p>O material de avaliação <b>' + escH_(aval) + '</b> saiu da CAAR às <b>' + hora + '</b> de ' + data + ' e está a caminho da escola.</p>' +
      '<table style="border-collapse:collapse;font-size:14px">' +
      linhaH_('Material', (p.Material || '-') + (p.Volumes ? ' · ' + p.Volumes + ' volume(s)' : '')) +
      linhaH_('Motorista', r.Motorista_Nome + (telMot ? ' · ' + telMot : '')) +
      linhaH_('Posição na rota', p.Ordem + 'ª parada de ' + ps.length) + '</table>' +
      '<p>Pedimos que haja um responsável (direção, coordenação ou secretaria) para receber e conferir o material.' +
      ' Depois da entrega, confirme o recebimento no aplicativo' + (cfg.APP_URL ? ' (<a href="' + escH_(cfg.APP_URL) + '">' + escH_(cfg.APP_URL) + '</a>)' : '') +
      ', com o mesmo login e senha do CAEd.</p>' +
      '<p style="color:#5a6b78;font-size:13px">' + escH_(cfg.CELULA || 'CAAR') + ' · ' + escH_(cfg.SECRETARIA || '') + '<br>Mensagem automática do sistema CAAR Entregas.</p></div>';
    var op = { to: para.join(','), subject: 'Provas a caminho: ' + aval + ' · ' + p.Escola, htmlBody: corpo, name: 'CAAR Entregas' };
    if (cfg.EMAIL_RESPOSTA) op.replyTo = cfg.EMAIL_RESPOSTA;
    MailApp.sendEmail(op);
    n++;
  });
  return n;
}
function escH_(s) { return String(s === null || s === undefined ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function linhaH_(a, b) { return '<tr><td style="padding:3px 10px 3px 0;color:#5a6b78">' + escH_(a) + '</td><td style="padding:3px 0"><b>' + escH_(b) + '</b></td></tr>'; }

// ------------------------------------------------------------------ escola
function dadosEscola_(req, u) {
  var paradas = tabela_('Paradas').linhas.filter(function (p) { return String(p.Unidade_ID) === u.u; });
  var rotas = {};
  tabela_('Rotas').linhas.forEach(function (r) { rotas[r.Rota_ID] = r; });
  var lista = paradas.filter(function (p) { return rotas[p.Rota_ID] && String(rotas[p.Rota_ID].Status) !== 'CANCELADA'; })
    .map(function (p) {
      var o = limpa_(p), r = rotas[p.Rota_ID];
      o.Data = String(r.Data); o.Avaliacao = String(r.Avaliacao); o.Motorista_Nome = String(r.Motorista_Nome);
      o.Versao = String(r.Versao || ''); o.Tipo = String(r.Tipo || ''); o.Saida_em = String(r.Saida_em || '');
      return o;
    });
  var t = tabela_('Avisos');
  var avisos = t.linhas.filter(function (a) { return String(a.Unidade_ID) === u.u; });
  var agora = agoraTxt_();
  avisos.forEach(function (a) { if (!a.Lido_em) t.atualizar(a, { Lido_em: agora }); });
  var un = unidadesPublicas_().filter(function (x) { return x.ID === u.u; })[0] || {};
  return { ok: true, unidade: un, paradas: lista, avisos: avisos.map(limpa_) };
}

function confirmarRecebimento_(req, u) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var t = tabela_('Paradas');
    var p = t.linhas.filter(function (x) { return String(x.Parada_ID) === String(req.parada_id); })[0];
    if (!p || String(p.Unidade_ID) !== u.u) throw new Error('Entrega não encontrada para esta unidade.');
    if (!req.nome) throw new Error('Informe seu nome.');
    var div = req.situacao === 'DIVERGENCIA';
    if (div && !req.anotacao) throw new Error('Descreva o problema no campo de anotações.');
    t.atualizar(p, {
      Status: div ? 'DIVERGENCIA' : 'CONFIRMADA', Confirmacao: div ? 'DIVERGENCIA' : 'OK',
      Confirmado_por: req.nome, Confirmado_funcao: req.funcao || '', Confirmado_em: agoraTxt_(),
      Anotacao_Escola: req.anotacao || ''
    });
    registrarLog_(u.l, div ? 'DIVERGENCIA' : 'CONFIRMACAO', p.Parada_ID + ' · ' + p.Escola);
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function responderAviso_(req, u) {
  var t = tabela_('Avisos');
  var a = t.linhas.filter(function (x) { return String(x.Aviso_ID) === String(req.aviso_id); })[0];
  if (!a || String(a.Unidade_ID) !== u.u) throw new Error('Aviso não encontrado.');
  t.atualizar(a, { Resposta: req.resposta || '', Respondido_por: req.nome || '', Respondido_em: agoraTxt_() });
  return { ok: true };
}

// ------------------------------------------------------------------ CAAR e gerência
function painel_(req, u) {
  var cfg = lerConfig_();
  var padrao = listaVersoes_(cfg.VERSOES);
  var avs = tabela_('Avaliacoes').linhas.filter(function (r) { return simNao_(r.Ativa) && String(r.Nome).trim(); });
  var versoes = {};
  avs.forEach(function (r) { var l = listaVersoes_(r.Versoes); versoes[String(r.Nome)] = l.length ? l : padrao; });
  return {
    ok: true,
    rotas: tabela_('Rotas').linhas.map(limpa_),
    paradas: tabela_('Paradas').linhas.map(limpa_),
    avisos: tabela_('Avisos').linhas.map(limpa_),
    unidades: unidadesPublicas_(),
    motoristas: tabela_('Usuarios').linhas.filter(function (r) { return String(r.Perfil).toUpperCase() === 'MOTORISTA' && simNao_(r.Ativo); })
      .map(function (r) { return { login: String(r.Login), nome: String(r.Nome), telefone: String(r.Telefone || '') }; }),
    avaliacoes: avs.map(function (r) { return String(r.Nome); }),
    versoes: versoes,
    agora: agoraTxt_()
  };
}
function listaVersoes_(s) { return String(s || '').split(';').map(function (x) { return x.trim(); }).filter(String); }

function criarRota_(req, u) {
  if (!req.data || !req.avaliacao || !req.motorista) throw new Error('Informe data, avaliação e motorista.');
  if (!req.paradas || !req.paradas.length) throw new Error('Inclua ao menos uma escola na rota.');
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var mot = tabela_('Usuarios').linhas.filter(function (r) { return igual_(r.Login, req.motorista); })[0];
    if (!mot) throw new Error('Motorista não encontrado.');
    var r = novaRota_(req, String(mot.Login), String(mot.Nome), 'ENTREGA', u);
    return { ok: true, rota_id: r.rota_id };
  } finally { lock.releaseLock(); }
}

// grava a rota e as paradas (chamar com o lock já obtido)
function novaRota_(req, motLogin, motNome, tipo, u) {
  var un = {};
  unidadesPublicas_().forEach(function (x) { un[x.ID] = x; });
  var rotaId = proximoId_('Rotas', 'Rota_ID', 'R');
  var n = Number(proximoId_('Paradas', 'Parada_ID', 'P').slice(1));
  var novas = req.paradas.map(function (p, i) {
    var x = un[p.unidade_id];
    if (!x) throw new Error('Unidade ' + p.unidade_id + ' não encontrada.');
    return {
      Parada_ID: 'P' + ('00000' + (n + i)).slice(-5), Rota_ID: rotaId, Ordem: i + 1, Unidade_ID: x.ID,
      INEP: x.INEP, Escola: x.Escola, Regiao: x.Regiao, Material: p.material || '', Volumes: p.volumes || '', Status: 'PENDENTE'
    };
  });
  tabela_('Rotas').inserir([{
    Rota_ID: rotaId, Data: req.data, Avaliacao: req.avaliacao, Versao: req.versao || '', Tipo: tipo,
    Motorista_Login: motLogin, Motorista_Nome: motNome, Descricao: req.descricao || '', Status: 'ATIVA',
    Criado_por: u.n, Criado_em: agoraTxt_()
  }]);
  tabela_('Paradas').inserir(novas);
  registrarLog_(u.l, tipo === 'RETIRADA' ? 'CRIAR_RETIRADA' : 'CRIAR_ROTA', rotaId + ' · ' + novas.length + ' parada(s)');
  return { rota_id: rotaId, paradas: novas };
}

// gestor que buscou as provas pessoalmente na CAAR
function registrarRetirada_(req, u) {
  if (!req.data || !req.avaliacao || !req.unidade_id) throw new Error('Informe data, avaliação e escola.');
  if (!req.item || !req.item.recebido_por) throw new Error('Informe o nome de quem retirou.');
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  var criada;
  try {
    criada = novaRota_({ data: req.data, avaliacao: req.avaliacao, versao: req.versao, descricao: 'Retirada no setor CAAR',
      paradas: [{ unidade_id: req.unidade_id, material: req.material, volumes: req.volumes }] }, u.l, 'Retirada no setor (' + u.n + ')', 'RETIRADA', u);
  } finally { lock.releaseLock(); }
  var it = req.item;
  it.parada_id = criada.paradas[0].Parada_ID;
  it.modo = 'RETIRADA';
  it.situacao = 'ENTREGUE';
  var res = registrarEntregas_({ itens: [it] }, u).resultados[0];
  if (!res.ok) {
    cancelarRota_({ rota_id: criada.rota_id }, u);
    throw new Error(res.erro);
  }
  return { ok: true, rota_id: criada.rota_id, parada_id: it.parada_id };
}

function cancelarRota_(req, u) {
  var t = tabela_('Rotas');
  var r = t.linhas.filter(function (x) { return String(x.Rota_ID) === String(req.rota_id); })[0];
  if (!r) throw new Error('Rota não encontrada.');
  t.atualizar(r, { Status: 'CANCELADA' });
  registrarLog_(u.l, 'CANCELAR_ROTA', r.Rota_ID);
  return { ok: true };
}

function enviarAviso_(req, u) {
  if (!req.mensagem) throw new Error('Escreva a mensagem.');
  var alvo = req.unidades || [];
  var un = unidadesPublicas_();
  if (alvo === 'TODAS') alvo = un.map(function (x) { return x.ID; });
  if (req.rota_id) {
    var vistos = {};
    alvo = tabela_('Paradas').linhas.filter(function (p) { return String(p.Rota_ID) === String(req.rota_id); })
      .map(function (p) { return String(p.Unidade_ID); }).filter(function (id) { if (vistos[id]) return false; vistos[id] = 1; return true; });
  }
  if (!alvo.length) throw new Error('Escolha ao menos uma unidade.');
  var mapa = {};
  un.forEach(function (x) { mapa[x.ID] = x; });
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var n = Number(proximoId_('Avisos', 'Aviso_ID', 'A').slice(1));
    var agora = agoraTxt_();
    var linhas = alvo.filter(function (id) { return mapa[id]; }).map(function (id, i) {
      return { Aviso_ID: 'A' + ('00000' + (n + i)).slice(-5), Data: agora, Autor: u.n, Unidade_ID: id, Escola: mapa[id].Escola, Parada_ID: req.parada_id || '', Mensagem: req.mensagem };
    });
    tabela_('Avisos').inserir(linhas);
    registrarLog_(u.l, 'AVISO', linhas.length + ' unidade(s)' + (req.rota_id ? ' · rota ' + req.rota_id : ''));
    return { ok: true, total: linhas.length };
  } finally { lock.releaseLock(); }
}

function arquivo_(req, u) {
  var id = String(req.id || '');
  var p = tabela_('Paradas').linhas.filter(function (x) { return String(x.Assinatura_ID) === id || String(x.Foto_ID) === id; })[0];
  if (!id || !p) throw new Error('Arquivo não encontrado.');
  if (u.p === 'ESCOLA' && String(p.Unidade_ID) !== u.u) throw new Error('Sem acesso a este arquivo.');
  if (u.p === 'MOTORISTA') {
    var r = tabela_('Rotas').linhas.filter(function (x) { return String(x.Rota_ID) === String(p.Rota_ID); })[0];
    if (!r || !igual_(r.Motorista_Login, u.l)) throw new Error('Sem acesso a este arquivo.');
  }
  var b = DriveApp.getFileById(id).getBlob();
  return { ok: true, dataUrl: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
}

// ---- cadastro de usuários e dados das escolas (somente perfil GERENTE)
function cadastros_(req, u) {
  return {
    ok: true,
    usuarios: tabela_('Usuarios').linhas.filter(function (r) { return String(r.Login).trim(); }).map(function (r) {
      return { Login: String(r.Login), Nome: String(r.Nome), Perfil: String(r.Perfil).toUpperCase(), Telefone: String(r.Telefone || ''), Ativo: simNao_(r.Ativo) ? 'SIM' : 'NAO' };
    }),
    unidades: tabela_('Unidades').linhas.filter(function (r) { return String(r.ID).trim(); }).map(function (r) {
      return { ID: String(r.ID), INEP: String(r.INEP), Escola: String(r.Escola), Condicao: String(r.Condicao), Regiao: String(r.Regiao || ''),
        Endereco: String(r.Endereco || ''), Bairro: String(r.Bairro || ''), Contato: String(r.Contato || ''), Email: String(r.Email || ''),
        Login: String(r.Login || ''), Ativo: simNao_(r.Ativo) ? 'SIM' : 'NAO' };
    })
  };
}

function usuarioSalvar_(req, u) {
  var d = req.usuario || {};
  var login = String(d.Login || '').trim().toLowerCase();
  var perfil = String(d.Perfil || '').toUpperCase();
  var nome = String(d.Nome || '').trim();
  var ativo = d.Ativo === 'NAO' ? 'NAO' : 'SIM';
  var senha = String(d.Senha || '').trim();
  if (!/^[a-z0-9._-]{3,30}$/.test(login)) throw new Error('Login: use de 3 a 30 letras minúsculas sem acento, números, ponto ou hífen.');
  if (!nome) throw new Error('Informe o nome.');
  if (PERFIS_USUARIO.indexOf(perfil) < 0) throw new Error('Perfil inválido.');
  if (senha && senha.length < 6) throw new Error('A senha precisa ter ao menos 6 caracteres.');
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var t = tabela_('Usuarios');
    var r = t.linhas.filter(function (x) { return igual_(x.Login, login); })[0];
    if (req.novo) {
      if (r) throw new Error('Já existe um usuário com o login "' + login + '".');
      var emUnidade = tabela_('Unidades').linhas.some(function (x) { return igual_(x.Login, login); });
      if (emUnidade) throw new Error('Este login já é usado por uma escola.');
      if (!senha) throw new Error('Defina uma senha para o novo usuário.');
      t.inserir([{ Login: login, Senha: senha, Nome: nome, Perfil: perfil, Telefone: d.Telefone || '', Ativo: ativo }]);
      registrarLog_(u.l, 'USUARIO_NOVO', login + ' · ' + perfil);
    } else {
      if (!r) throw new Error('Usuário não encontrado.');
      if (igual_(login, u.l) && (perfil !== 'GERENTE' || ativo !== 'SIM')) throw new Error('Você não pode tirar o seu próprio perfil de gerente nem se desativar.');
      var campos = { Nome: nome, Perfil: perfil, Telefone: d.Telefone || '', Ativo: ativo };
      if (senha) campos.Senha = senha;
      t.atualizar(r, campos);
      registrarLog_(u.l, 'USUARIO_ALTERADO', login + ' · ' + perfil + ' · ' + ativo + (senha ? ' · senha trocada' : ''));
    }
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function unidadeSalvar_(req, u) {
  var d = req.unidade || {};
  var t = tabela_('Unidades');
  var r = t.linhas.filter(function (x) { return String(x.ID) === String(d.ID); })[0];
  if (!r) throw new Error('Unidade não encontrada.');
  var email = String(d.Email || '').toLowerCase().replace(/\s+/g, '');
  email.split(/[;,]/).filter(String).forEach(function (e) { if (!/^[^@]+@[^@]+\.[^@]+$/.test(e)) throw new Error('E-mail inválido: ' + e); });
  t.atualizar(r, { Contato: d.Contato || '', Email: email, Endereco: d.Endereco || '', Bairro: d.Bairro || '', Ativo: d.Ativo === 'NAO' ? 'NAO' : 'SIM' });
  registrarLog_(u.l, 'UNIDADE_ALTERADA', r.ID + ' · ' + r.Escola);
  return { ok: true };
}

// ------------------------------------------------------------------ utilidades de planilha
function tabela_(nome) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nome);
  if (!sh) throw new Error('Aba "' + nome + '" não encontrada.');
  var v = sh.getDataRange().getValues();
  var cab = v[0].map(function (h) { return String(h).trim(); });
  var linhas = [];
  for (var i = 1; i < v.length; i++) {
    if (v[i].join('') === '') continue;
    var o = { _linha: i + 1 };
    cab.forEach(function (h, j) { if (!h) return; var x = v[i][j]; o[h] = x instanceof Date ? dataTxt_(x, h) : (x === undefined || x === null ? '' : x); });
    linhas.push(o);
  }
  return {
    linhas: linhas,
    atualizar: function (obj, campos) {
      Object.keys(campos).forEach(function (k) {
        var c = cab.indexOf(k);
        if (c < 0) throw new Error('Coluna "' + k + '" não existe na aba ' + nome + '. Execute configurarSistema().');
        sh.getRange(obj._linha, c + 1).setNumberFormat('@').setValue(String(campos[k]));
        obj[k] = campos[k];
      });
    },
    inserir: function (objs) {
      if (!objs.length) return;
      // grava logo depois da última linha com dados (linhas vazias formatadas não contam)
      var ini = (linhas.length ? linhas[linhas.length - 1]._linha : 1) + 1;
      var m = objs.map(function (o) { return cab.map(function (h) { return o[h] === undefined ? '' : String(o[h]); }); });
      sh.getRange(ini, 1, m.length, cab.length).setNumberFormat('@').setValues(m);
      m.forEach(function (row, i) { var o = { _linha: ini + i }; cab.forEach(function (h, j) { if (h) o[h] = row[j]; }); linhas.push(o); });
    }
  };
}

function proximoId_(aba, col, pref) {
  var max = 0;
  tabela_(aba).linhas.forEach(function (r) {
    var n = Number(String(r[col]).replace(/\D/g, ''));
    if (n > max) max = n;
  });
  return pref + ('00000' + (max + 1)).slice(-5);
}

function unidadesPublicas_() {
  return tabela_('Unidades').linhas.filter(function (r) { return simNao_(r.Ativo); }).map(function (r) {
    return { ID: String(r.ID), INEP: String(r.INEP), Escola: String(r.Escola), Condicao: String(r.Condicao), Escola_Sede: String(r.Escola_Sede || ''),
      Regiao: String(r.Regiao || ''), Endereco: String(r.Endereco || ''), Bairro: String(r.Bairro || ''), Contato: String(r.Contato || ''), Email: String(r.Email || '') };
  });
}

function limpa_(o) {
  var r = {};
  Object.keys(o).forEach(function (k) { if (k !== '_linha' && k !== 'Senha' && k !== '') r[k] = o[k] === null || o[k] === undefined ? '' : String(o[k]); });
  return r;
}

function lerConfig_() {
  var c = {};
  tabela_('Config').linhas.forEach(function (r) { if (String(r.Chave).trim()) c[String(r.Chave)] = String(r.Valor); });
  return c;
}

function gravarConfig_(chave, valor) {
  var t = tabela_('Config');
  var r = t.linhas.filter(function (x) { return String(x.Chave) === chave; })[0];
  if (r) t.atualizar(r, { Valor: valor });
  else t.inserir([{ Chave: chave, Valor: valor, Descricao: '' }]);
}

function configPublica_() {
  var c = lerConfig_();
  return { ORGAO: c.ORGAO, SECRETARIA: c.SECRETARIA, CELULA: c.CELULA, TITULO: c.TITULO,
    EXIGIR_FOTO: c.EXIGIR_FOTO, EXIGIR_ASSINATURA: c.EXIGIR_ASSINATURA, ENVIAR_EMAIL: c.ENVIAR_EMAIL };
}

function registrarLog_(usuario, acao, detalhe) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Log');
  if (sh) sh.appendRow([agoraTxt_(), usuario, acao, detalhe]);
}

function igual_(a, b) { return String(a).trim().toLowerCase() === String(b).trim().toLowerCase(); }
function mesmaSenha_(guardada, digitada) {
  var a = String(guardada).trim(), b = String(digitada).trim();
  if (!a) return false;
  if (a === b) return true;
  return /^\d+$/.test(a) && /^\d+$/.test(b) && Number(a) === Number(b); // zeros à esquerda perdidos pelo Sheets
}
function simNao_(v) { return String(v).trim().toUpperCase() === 'SIM'; }
function agoraTxt_() { return Utilities.formatDate(new Date(), 'America/Fortaleza', "yyyy-MM-dd'T'HH:mm:ss"); }
function dataTxt_(d, col) {
  var f = col === 'Data' ? 'yyyy-MM-dd' : "yyyy-MM-dd'T'HH:mm:ss";
  return Utilities.formatDate(d, 'America/Fortaleza', f);
}


// ======================= preparação da demonstração (v2) =======================
if (!st.v2) {
  atualizarEstrutura_();
  var tu = tabela_('Unidades');
  tu.linhas.forEach(function (u) { if (u.ID === 'U001' || u.ID === 'U003' || u.ID === 'U129') tu.atualizar(u, { Email: 'escola.' + u.INEP + '@exemplo.edu.br' }); });
  var trr = tabela_('Rotas');
  trr.linhas.forEach(function (r) { trr.atualizar(r, { Versao: r.Rota_ID === 'R00001' ? '3º bimestre' : '4º bimestre' }); });
  st.v2 = true; salvar();
}
// ==========================================================================================
window.DemoServer = { post: function (body) { var r = doPost({ postData: { contents: body } }); salvar(); return r; },
  reiniciar: function () { localStorage.removeItem(CHAVE); location.reload(); } };
})();
