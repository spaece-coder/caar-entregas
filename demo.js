// CAAR Entregas · MODO DEMONSTRAÇÃO
// Roda o mesmo código do servidor (Codigo.gs) dentro do navegador, com dados de teste.
// Só é usado enquanto config.js estiver sem o endereço do servidor.
(function () {
var CHAVE = 'caar_demo_v1';
function hojeOff(d) { var x = new Date(Date.now() + d * 864e5 - 3 * 36e5); return x.toISOString().slice(0, 10); }
var BASE = {"Unidades": [["ID", "INEP", "Escola", "Condicao", "Escola_Sede", "Regiao", "Endereco", "Bairro", "Contato", "Login", "Senha", "Origem_Senha", "Ativo"], ["U001", "23061944", "ADRIANO MARTINS EEIEF", "Escola", "", "PRAIA", "CE 090, Km 05, S/N", "Pacheco", "3318-9026", "23061944", "1234", "Demonstração", "SIM"], ["U008", "23062100", "AUGUSTO CESAR SILVA SALES EEIEF", "Escola", "", "SEDE", "Rua 15 de Novembro, N.º 496", "Itambe", "3342-5206", "23062100", "1234", "Demonstração", "SIM"], ["U009", "23062118", "PROFISSIONAL BATISTA EEIEF", "Escola", "", "SEDE", "Rua 02, Nº. 105", "Pq. Soledade", "3342-1407", "23062118", "1234", "Demonstração", "SIM"], ["U011", "23062207", "CORALIA GONZAGA SALES EEIEF", "Escola", "", "SEDE", "Rua Vereador Gilberto Gadelha, S/N", "Pq. Soledade", "3342-2652", "23062207", "1234", "Demonstração", "SIM"], ["U003", "23061960", "ALBA PESSOA DA SILVA EEIEF", "Escola", "", "PRAIA", "Rua São Miguel, Nº 105", "Guagiru", "3318-9829", "23061960", "1234", "Demonstração", "SIM"], ["U010", "23062169", "CELINA SA MORAIS EEIEF", "Escola", "", "PRAIA", "Rua Otaviano Costa, SN", "Icarai", "3318-3128", "23062169", "1234", "Demonstração", "SIM"], ["U002", "23061952", "AFFONSO DE MEDEIROS EEIEF", "Escola", "", "PARQUE TABAPUA", "Rua 05, S/N", "Tabapua", "3285-6066", "23061952", "1234", "Demonstração", "SIM"], ["U007", "23062061", "DOM ANTONIO DE ALMEIDA LUSTOSA EEIEF", "Escola", "", "PARQUE TABAPUA", "Rua Pery, Nº 951", "Parque Albano", "3481-5993", "23062061", "1234", "Demonstração", "SIM"], ["U005", "23062029", "MONSENHOR ANDRE VIANA CAMURCA EEIEF", "Escola", "", "METROPOLE", "Rua NW 05, Nº 40", "Conjunto Araturi", "3475-1450", "23062029", "1234", "Demonstração", "SIM"], ["U015", "23062290", "EDGARD VIEIRA GUERRA EEIEF", "Escola", "", "METROPOLE", "Av. Contorno Sul, 255", "Nova Metropole", "3213-3711", "23062290", "1234", "Demonstração", "SIM"], ["U129", "23063025", "BRASILEIRINHO", "Anexo", "MANUEL CAMILO EEIEF", "PARQUE TABAPUA", "Rua Polonia ,Nº 1084", "Parque das Nações", "", "23063025A1", "1234", "Demonstração", "SIM"]], "Usuarios": [["Login", "Senha", "Nome", "Perfil", "Telefone", "Ativo"], ["caar", "1234", "Equipe CAAR", "CAAR", "", "SIM"], ["mot01", "1234", "Motorista 01", "MOTORISTA", "", "SIM"], ["mot02", "1234", "Motorista 02", "MOTORISTA", "", "SIM"]], "Avaliacoes": [["ID", "Nome", "Ativa"], ["AV01", "Avalie.CE", "SIM"], ["AV02", "Avalia B3", "SIM"], ["AV03", "SPAECE", "SIM"], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]], "Rotas": [["Rota_ID", "Data", "Avaliacao", "Motorista_Login", "Motorista_Nome", "Descricao", "Status", "Criado_por", "Criado_em"]], "Paradas": [["Parada_ID", "Rota_ID", "Ordem", "Unidade_ID", "INEP", "Escola", "Regiao", "Material", "Volumes", "Status", "Envio_ID", "Entregue_em", "Recebido_por", "Funcao", "Telefone", "Volumes_Entregues", "Anotacao_Motorista", "Latitude", "Longitude", "Precisao_m", "Assinatura_ID", "Foto_ID", "Sincronizado_em", "Confirmacao", "Confirmado_por", "Confirmado_funcao", "Confirmado_em", "Anotacao_Escola"]], "Avisos": [["Aviso_ID", "Data", "Autor", "Unidade_ID", "Escola", "Parada_ID", "Mensagem", "Lido_em", "Resposta", "Respondido_por", "Respondido_em"]], "Log": [["Data_Hora", "Usuario", "Acao", "Detalhe"]], "Config": [["Chave", "Valor", "Descricao"], ["ORGAO", "Prefeitura Municipal de Caucaia", "Linha 1 do cabeçalho do comprovante"], ["SECRETARIA", "Secretaria Municipal de Educação", "Linha 2 do cabeçalho"], ["CELULA", "Célula de Avaliação da Aprendizagem e Resultados (CAAR)", "Linha 3 do cabeçalho"], ["TITULO", "COMPROVANTE DE ENTREGA DE MATERIAL DE AVALIAÇÃO", "Título do comprovante"], ["PASTA_DRIVE_ID", "DEMO", "Preenchido automaticamente na instalação (fotos e assinaturas)"], ["EXIGIR_FOTO", "NAO", "SIM = motorista só conclui a entrega com foto"], ["EXIGIR_ASSINATURA", "SIM", "SIM = motorista só conclui a entrega com assinatura"], ["VERSAO", "1.0", "Versão do sistema"], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]]};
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
  getDataRange: function () { return { getValues: function () { return v.map(function (r) { return r.slice(); }); } }; },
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
var ContentService = { MimeType: { JSON: 1 }, createTextOutput: function (t) { return { setMimeType: function () { return t; } }; } };
// ======================= código do servidor (idêntico ao Codigo.gs) =======================
/**
 * CAAR Entregas · Servidor (Google Apps Script)
 * Secretaria Municipal de Educação de Caucaia · CAAR
 *
 * Este código fica DENTRO da planilha "Banco_Entregas_CAAR" (Extensões > Apps Script).
 * As senhas nunca saem da planilha: o app envia login e senha, o servidor confere
 * e devolve apenas um "crachá" (token) assinado.
 *
 * Instalação: execute uma vez a função configurarSistema() e depois
 * Implantar > Nova implantação > App da Web (Executar como: Eu; Acesso: Qualquer pessoa).
 */

var VERSAO_API = '1.0';
var DIAS_TOKEN = { CAAR: 7, ESCOLA: 7, MOTORISTA: 30 };
var MAX_TENTATIVAS = 6;        // erros de senha seguidos antes do bloqueio
var BLOQUEIO_SEG = 15 * 60;    // 15 minutos

// ------------------------------------------------------------------ instalação
function configurarSistema() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SEGREDO')) {
    props.setProperty('SEGREDO', Utilities.getUuid() + Utilities.getUuid());
  }
  var cfg = lerConfig_();
  var pastaId = cfg.PASTA_DRIVE_ID;
  var ok = false;
  if (pastaId) { try { DriveApp.getFolderById(pastaId); ok = true; } catch (e) {} }
  if (!ok) {
    var pasta = DriveApp.createFolder('CAAR Entregas · Fotos e assinaturas');
    gravarConfig_('PASTA_DRIVE_ID', pasta.getId());
  }
  ['Rotas', 'Paradas', 'Avisos', 'Log'].forEach(function (n) {
    if (!ss.getSheetByName(n)) throw new Error('A aba "' + n + '" não existe. Importe a planilha-base completa.');
  });
  registrarLog_('sistema', 'INSTALACAO', 'configurarSistema executado');
  return 'Sistema configurado. Agora faça a implantação como App da Web.';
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
    var u = verificarToken_(req.token, acao === 'registrar_entregas');
    var mapa = {
      dados_motorista: [['MOTORISTA', 'CAAR'], dadosMotorista_],
      registrar_entregas: [['MOTORISTA', 'CAAR'], registrarEntregas_],
      dados_escola: [['ESCOLA'], dadosEscola_],
      confirmar_recebimento: [['ESCOLA'], confirmarRecebimento_],
      responder_aviso: [['ESCOLA'], responderAviso_],
      painel: [['CAAR'], painel_],
      criar_rota: [['CAAR'], criarRota_],
      cancelar_rota: [['CAAR'], cancelarRota_],
      enviar_aviso: [['CAAR'], enviarAviso_],
      arquivo: [['CAAR', 'ESCOLA', 'MOTORISTA'], arquivo_]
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
  return obj;
}

// ------------------------------------------------------------------ motorista
function dadosMotorista_(req, u) {
  var rotas = tabela_('Rotas').linhas.filter(function (r) {
    return String(r.Status) !== 'CANCELADA' && (u.p === 'CAAR' || igual_(r.Motorista_Login, u.l));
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
        if (u.p === 'MOTORISTA') {
          var rota = tabela_('Rotas').linhas.filter(function (r) { return String(r.Rota_ID) === String(p.Rota_ID); })[0];
          if (!rota || !igual_(rota.Motorista_Login, u.l)) throw new Error('Esta parada não pertence à sua rota.');
        }
        if (p.Envio_ID && String(p.Envio_ID) === String(it.envio_id)) {
          resultados.push({ envio_id: it.envio_id, ok: true, repetido: true });
          return;
        }
        if (p.Envio_ID && (String(p.Status) === 'ENTREGUE' || String(p.Status) === 'CONFIRMADA' || String(p.Status) === 'DIVERGENCIA')) {
          throw new Error('Esta parada já tinha uma entrega registrada (' + p.Entregue_em + ').');
        }
        var sit = it.situacao === 'NAO_ENTREGUE' ? 'NAO_ENTREGUE' : 'ENTREGUE';
        var stFinal = sit;
        // se a escola já confirmou antes de o celular do motorista sincronizar, mantém a confirmação
        if (sit === 'ENTREGUE' && p.Confirmacao) stFinal = String(p.Confirmacao) === 'OK' ? 'CONFIRMADA' : 'DIVERGENCIA';
        if (sit === 'ENTREGUE') {
          if (!it.recebido_por) throw new Error('Falta o nome de quem recebeu.');
          if (simNao_(cfg.EXIGIR_ASSINATURA) && !it.assinatura) throw new Error('Falta a assinatura.');
          if (simNao_(cfg.EXIGIR_FOTO) && !it.foto) throw new Error('Falta a foto.');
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
          Assinatura_ID: assId, Foto_ID: fotoId, Sincronizado_em: agoraTxt_()
        });
        registrarLog_(u.l, sit, p.Parada_ID + ' · ' + p.Escola);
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

// ------------------------------------------------------------------ escola
function dadosEscola_(req, u) {
  var paradas = tabela_('Paradas').linhas.filter(function (p) { return String(p.Unidade_ID) === u.u; });
  var rotas = {};
  tabela_('Rotas').linhas.forEach(function (r) { rotas[r.Rota_ID] = r; });
  var lista = paradas.filter(function (p) { return rotas[p.Rota_ID] && String(rotas[p.Rota_ID].Status) !== 'CANCELADA'; })
    .map(function (p) {
      var o = limpa_(p), r = rotas[p.Rota_ID];
      o.Data = r.Data; o.Avaliacao = r.Avaliacao; o.Motorista_Nome = r.Motorista_Nome;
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

// ------------------------------------------------------------------ CAAR
function painel_(req, u) {
  return {
    ok: true,
    rotas: tabela_('Rotas').linhas.map(limpa_),
    paradas: tabela_('Paradas').linhas.map(limpa_),
    avisos: tabela_('Avisos').linhas.map(limpa_),
    unidades: unidadesPublicas_(),
    motoristas: tabela_('Usuarios').linhas.filter(function (r) { return String(r.Perfil).toUpperCase() === 'MOTORISTA' && simNao_(r.Ativo); })
      .map(function (r) { return { login: String(r.Login), nome: String(r.Nome), telefone: String(r.Telefone || '') }; }),
    avaliacoes: tabela_('Avaliacoes').linhas.filter(function (r) { return simNao_(r.Ativa); }).map(function (r) { return String(r.Nome); }),
    agora: agoraTxt_()
  };
}

function criarRota_(req, u) {
  if (!req.data || !req.avaliacao || !req.motorista) throw new Error('Informe data, avaliação e motorista.');
  if (!req.paradas || !req.paradas.length) throw new Error('Inclua ao menos uma escola na rota.');
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var mot = tabela_('Usuarios').linhas.filter(function (r) { return igual_(r.Login, req.motorista); })[0];
    if (!mot) throw new Error('Motorista não encontrado.');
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
      Rota_ID: rotaId, Data: req.data, Avaliacao: req.avaliacao, Motorista_Login: String(mot.Login),
      Motorista_Nome: String(mot.Nome), Descricao: req.descricao || '', Status: 'ATIVA',
      Criado_por: u.n, Criado_em: agoraTxt_()
    }]);
    tabela_('Paradas').inserir(novas);
    registrarLog_(u.l, 'CRIAR_ROTA', rotaId + ' · ' + novas.length + ' paradas');
    return { ok: true, rota_id: rotaId };
  } finally { lock.releaseLock(); }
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
  if (!alvo.length) throw new Error('Escolha ao menos uma unidade.');
  var mapa = {};
  un.forEach(function (x) { mapa[x.ID] = x; });
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var n = Number(proximoId_('Avisos', 'Aviso_ID', 'A').slice(1));
    var agora = agoraTxt_();
    tabela_('Avisos').inserir(alvo.filter(function (id) { return mapa[id]; }).map(function (id, i) {
      return { Aviso_ID: 'A' + ('00000' + (n + i)).slice(-5), Data: agora, Autor: u.n, Unidade_ID: id, Escola: mapa[id].Escola, Parada_ID: req.parada_id || '', Mensagem: req.mensagem };
    }));
    registrarLog_(u.l, 'AVISO', alvo.length + ' unidade(s)');
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function arquivo_(req, u) {
  var id = String(req.id || '');
  var p = tabela_('Paradas').linhas.filter(function (x) { return String(x.Assinatura_ID) === id || String(x.Foto_ID) === id; })[0];
  if (!id || !p) throw new Error('Arquivo não encontrado.');
  if (u.p === 'ESCOLA' && String(p.Unidade_ID) !== u.u) throw new Error('Sem acesso a este arquivo.');
  var b = DriveApp.getFileById(id).getBlob();
  return { ok: true, dataUrl: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) };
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
    cab.forEach(function (h, j) { o[h] = v[i][j] instanceof Date ? dataTxt_(v[i][j], h) : v[i][j]; });
    linhas.push(o);
  }
  return {
    linhas: linhas,
    atualizar: function (obj, campos) {
      Object.keys(campos).forEach(function (k) {
        var c = cab.indexOf(k);
        if (c < 0) throw new Error('Coluna "' + k + '" não existe na aba ' + nome + '.');
        sh.getRange(obj._linha, c + 1).setNumberFormat('@').setValue(String(campos[k]));
        obj[k] = campos[k];
      });
    },
    inserir: function (objs) {
      if (!objs.length) return;
      var ini = sh.getLastRow() + 1;
      var m = objs.map(function (o) { return cab.map(function (h) { return o[h] === undefined ? '' : String(o[h]); }); });
      sh.getRange(ini, 1, m.length, cab.length).setNumberFormat('@').setValues(m);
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
      Regiao: String(r.Regiao || ''), Endereco: String(r.Endereco || ''), Bairro: String(r.Bairro || ''), Contato: String(r.Contato || '') };
  });
}

function limpa_(o) {
  var r = {};
  Object.keys(o).forEach(function (k) { if (k !== '_linha' && k !== 'Senha') r[k] = o[k] === null ? '' : String(o[k]); });
  return r;
}

function lerConfig_() {
  var c = {};
  tabela_('Config').linhas.forEach(function (r) { c[String(r.Chave)] = String(r.Valor); });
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
    EXIGIR_FOTO: c.EXIGIR_FOTO, EXIGIR_ASSINATURA: c.EXIGIR_ASSINATURA };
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

// ==========================================================================================
window.DemoServer = { post: function (body) { var r = doPost({ postData: { contents: body } }); salvar(); return r; },
  reiniciar: function () { localStorage.removeItem(CHAVE); location.reload(); } };
})();
