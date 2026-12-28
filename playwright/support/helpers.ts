export function generateOrderCode(prefixo = 'VLO', tamanho = 6) {
    const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let sufixo = '';
    for (let i = 0; i < tamanho; i++) {
      sufixo += caracteres[Math.floor(Math.random() * caracteres.length)];
    }
    return `${prefixo}-${sufixo}`;
  }
  
  // const order = generateOrderCode(); // ex.: 'VLO-I1QU45'
  
import type { Page } from '@playwright/test'

export async function searchOrder(page: Page, orderNumber: string) {
  await page.getByRole('textbox', { name: 'Número do Pedido' }).fill(orderNumber)
  await page.getByRole('button', { name: 'Buscar Pedido' }).click()
}