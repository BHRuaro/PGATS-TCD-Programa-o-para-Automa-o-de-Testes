const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', () => {
  let servico;

  beforeEach(() => {
    servico = new ServicoDePagamento();
  });

  describe('#pagar', () => {
    it('deve armazenar o pagamento com as propriedades corretas', () => {
      servico.pagar('0987-7656-3475', 'Samar', 50.00);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.codigoBarras, '0987-7656-3475');
      assert.strictEqual(pagamento.empresa, 'Samar');
      assert.strictEqual(pagamento.valor, 50.00);
    });

    it('deve atribuir categoria "cara" quando valor for maior que 100.00', () => {
      servico.pagar('0987-7656-3475', 'Samar', 156.87);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.categoria, 'cara');
    });

    it('deve atribuir categoria "padrão" quando valor for igual a 100.00', () => {
      servico.pagar('1234-5678-9012', 'Empresa X', 100.00);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.categoria, 'padrão');
    });

    it('deve atribuir categoria "padrão" quando valor for menor que 100.00', () => {
      servico.pagar('1111-2222-3333', 'Empresa Y', 99.99);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.categoria, 'padrão');
    });

    it('deve acumular múltiplos pagamentos na lista', () => {
      servico.pagar('0001-0001-0001', 'EmpA', 50.00);
      servico.pagar('0002-0002-0002', 'EmpB', 200.00);
      servico.pagar('0003-0003-0003', 'EmpC', 75.00);
      const ultimo = servico.consultarUltimoPagamento();
      assert.strictEqual(ultimo.empresa, 'EmpC');
    });
  });

  describe('#consultarUltimoPagamento', () => {
    it('deve retornar null quando não houver pagamentos', () => {
      assert.strictEqual(servico.consultarUltimoPagamento(), null);
    });

    it('deve retornar apenas o último pagamento realizado', () => {
      servico.pagar('0001-0001-0001', 'EmpA', 50.00);
      servico.pagar('0002-0002-0002', 'EmpB', 200.00);
      const ultimo = servico.consultarUltimoPagamento();
      assert.strictEqual(ultimo.codigoBarras, '0002-0002-0002');
      assert.strictEqual(ultimo.empresa, 'EmpB');
      assert.strictEqual(ultimo.valor, 200.00);
      assert.strictEqual(ultimo.categoria, 'cara');
    });

    it('deve retornar o pagamento correto após múltiplas chamadas', () => {
      servico.pagar('0001-0001-0001', 'EmpA', 50.00);
      assert.strictEqual(servico.consultarUltimoPagamento().empresa, 'EmpA');
      servico.pagar('0002-0002-0002', 'EmpB', 200.00);
      assert.strictEqual(servico.consultarUltimoPagamento().empresa, 'EmpB');
    });
  });
});
